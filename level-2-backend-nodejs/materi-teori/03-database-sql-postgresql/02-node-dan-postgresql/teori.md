# Node dan PostgreSQL: Menghubungkan API ke Database

> Waktu baca: 30 menit. Prasyarat: [SQL dasar](../01-sql-dasar/teori.md) dan
> [Express: routing dan middleware](../../02-express-rest-api/02-express-routing-dan-middleware/teori.md).
> Semua hasil di bawah dicek dengan paket `pg` 8 dan PostgreSQL 16.

## Kenapa ini penting

Sekarang dua dunia disambungkan: API Express di satu sisi, database di sisi lain. Di sinilah
celah keamanan paling terkenal di dunia web, **SQL injection**, terjadi kalau caranya salah.
Pewawancara backend hampir selalu menanyakan ini.

Topik ini juga membahas hal yang membedakan aplikasi latihan dari aplikasi sungguhan:
menerjemahkan error database menjadi status HTTP yang benar, dan transaksi supaya data tidak
setengah tersimpan.

## Koneksi: `Pool`

```javascript
// src/db.js
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // contoh: postgres://postgres:password@localhost:5432/belajar_nodejs
});

module.exports = pool;
```

Membuka koneksi ke database itu mahal. **Pool** menyimpan beberapa koneksi yang sudah terbuka
dan meminjamkannya bergantian ke setiap permintaan, seperti kolam mobil rental. Buat pool
**sekali** saat aplikasi mulai, lalu pakai di mana-mana.

Alamat database (beserta password) diambil dari `process.env`, bukan ditulis di kode.

## Menjalankan query

```javascript
const pool = require("./db");

async function cariPesanan(id) {
  const hasil = await pool.query(
    "SELECT id, total, status FROM pesanan WHERE id = $1",
    [id],
  );
  return hasil.rows[0] ?? null;
}
```

`pool.query` mengembalikan Promise berisi objek hasil:

| Properti | Isi |
|---|---|
| `rows` | Array baris, setiap baris berupa object `{ kolom: nilai }` |
| `rowCount` | Jumlah baris yang diambil atau diubah |

`rows[0] ?? null`: kalau tidak ditemukan, `rows` adalah array kosong. Kembalikan `null` supaya
controller bisa membalas 404.

### Jebakan tipe angka

```javascript
const c = await pool.query("SELECT COUNT(*) FROM pesanan");
console.log(c.rows[0]); // { count: '5' }  ← TEKS, bukan angka
```

`COUNT` dan `SUM` di PostgreSQL menghasilkan tipe angka besar (`bigint`/`numeric`), dan `pg`
mengembalikannya sebagai **teks** supaya tidak ada angka yang terpotong. Kolom `INTEGER` biasa
tetap angka. Ubah dengan `Number(...)` sebelum dihitung atau dikirim ke frontend.

## SQL injection: celah paling terkenal

Jangan pernah **menyambung teks dari pengguna** ke dalam SQL:

```javascript
// ❌ JANGAN
async function cariByEmail(email) {
  const sql = `SELECT id, nama FROM pelanggan WHERE email = '${email}'`;
  return (await pool.query(sql)).rows;
}

await cariByEmail("andi@contoh.id");       // [ { id: 1, nama: 'Andi' } ]
await cariByEmail("x' OR '1'='1");         // SEMUA pelanggan!
```

Teks `x' OR '1'='1` mengubah SQL menjadi:

```sql
SELECT id, nama FROM pelanggan WHERE email = 'x' OR '1'='1'
```

`'1'='1'` selalu benar, jadi seluruh tabel bocor. Dengan input lain, penyerang bisa melewati
login, mengubah data, atau menghapus tabel.

Solusinya: **parameterized query**. Tulis `$1`, `$2`, ... di SQL, dan kirim nilainya terpisah:

```javascript
// ✅ BENAR
const hasil = await pool.query(
  "SELECT id, nama FROM pelanggan WHERE email = $1",
  [email],
);
// input "x' OR '1'='1" dicari apa adanya sebagai email → tidak ketemu → null
```

Database menerima SQL dan nilainya secara terpisah, jadi nilai itu **tidak pernah** dibaca
sebagai perintah. Aturannya mutlak: **semua** nilai dari luar (body, params, query string,
header) masuk lewat `$n`, termasuk yang menurutmu "pasti angka".

`$n` hanya untuk **nilai**. Nama kolom atau arah urutan (misalnya dari `?urut=harga`) tidak
bisa memakai `$n`; cocokkan dulu dengan daftar yang diizinkan
(`["harga", "nama"].includes(urut)`).

## `RETURNING`: ambil data yang baru disimpan

```javascript
async function tambahPelanggan(nama, email, kota) {
  const { rows } = await pool.query(
    "INSERT INTO pelanggan (nama, email, kota) VALUES ($1, $2, $3) RETURNING *",
    [nama, email, kota],
  );
  return rows[0]; // lengkap dengan id yang dibuat database
}
```

`RETURNING *` mengembalikan baris yang baru dibuat, sehingga API bisa langsung membalas 201
beserta `id`-nya tanpa query kedua.

## Menerjemahkan error database

Saat constraint dilanggar, `pg` melempar error dengan `code` (kode resmi PostgreSQL) dan
`constraint` (nama aturannya):

| Kasus | `error.code` | Status HTTP yang tepat |
|---|---|---|
| Nilai `UNIQUE` kembar (email sudah terdaftar) | `23505` | 409 Conflict |
| Foreign key tidak ada | `23503` | 400 atau 404 |
| `NOT NULL` dilanggar | `23502` | 400 |
| `CHECK` dilanggar | `23514` | 400 |
| Format salah, misalnya id `"abc"` untuk kolom integer | `22P02` | 400 |
| Database tidak bisa dihubungi | (error koneksi) | 500/503 |

```javascript
async function daftar(req, res, next) {
  try {
    const pelanggan = await service.daftar(req.body);
    res.status(201).json(pelanggan);
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({ pesan: "Email sudah terdaftar" });
    }
    next(error); // sisanya ke error handler → 500
  }
}
```

Tetap validasi input di service **sebelum** query (lebih cepat, pesan lebih jelas). Constraint
database adalah jaring pengaman kedua.

## Transaksi: semua berhasil atau semua batal

Beberapa pekerjaan harus terjadi bersama: mengurangi stok **dan** mencatat pesanan; mengurangi
saldo A **dan** menambah saldo B. Kalau yang kedua gagal setelah yang pertama berhasil, data
menjadi tidak masuk akal.

```javascript
async function bayarPesanan(pesananId) {
  const client = await pool.connect(); // pinjam SATU koneksi untuk seluruh transaksi
  try {
    await client.query("BEGIN");
    const { rows } = await client.query(
      "SELECT status FROM pesanan WHERE id = $1 FOR UPDATE",
      [pesananId],
    );
    if (rows.length === 0) throw new Error("Pesanan tidak ditemukan");
    if (rows[0].status !== "menunggu") {
      throw new Error(`Pesanan berstatus ${rows[0].status}`);
    }
    await client.query("UPDATE pesanan SET status = 'lunas' WHERE id = $1", [pesananId]);
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK"); // batalkan semua langkah
    throw error;
  } finally {
    client.release(); // kembalikan koneksi ke pool, berhasil atau gagal
  }
}
```

- Transaksi harus memakai **satu** koneksi (`client`), bukan `pool.query`, karena setiap
  `pool.query` bisa saja memakai koneksi berbeda.
- `FOR UPDATE` mengunci baris itu sampai transaksi selesai, sehingga dua permintaan bayar yang
  datang bersamaan tidak sama-sama lolos (lihat bagian *race condition* di
  [membaca dokumen teknis](../../../../level-0-dasar-engineering/materi-teori/05-membaca-dokumen-teknis.md)).
- `client.release()` di `finally`. Kalau lupa, pool kehabisan koneksi dan seluruh API macet.

## Di mana query ditulis?

Tambahkan satu lapisan lagi di bawah service:

```text
routes → controllers → services → repositories → database
```

**Repository** hanya berisi fungsi query (`cariById`, `tambah`, `hapus`). Service memanggil
repository dan berisi aturan bisnis. Kalau suatu hari database diganti, atau query perlu
dioptimasi, hanya repository yang berubah.

## ORM: Sequelize sekilas

Praktikum 02 memakai **Sequelize**, sebuah ORM (*Object-Relational Mapping*): kamu menulis
`Pelanggan.findAll({ where: { kota: "Jogja" } })` alih-alih SQL. ORM membuat query sederhana
lebih singkat dan otomatis memakai parameter. Tapi tetap pahami SQL di baliknya: saat query
lambat atau hasilnya aneh, yang dibaca adalah SQL yang dihasilkan ORM. Laravel memakai ORM
serupa bernama Eloquent.

## Kesalahan umum

- **Menyambung input ke SQL** dengan template literal atau `+`.
- **Membuat `Pool` baru di setiap request.**
- **Lupa `client.release()`** setelah `pool.connect()`.
- **Transaksi dengan `pool.query`** alih-alih satu `client`.
- **Mengirim `COUNT`/`SUM` sebagai teks** ke frontend.
- **Membalas 500 untuk email kembar** atau id yang tidak valid.
- **Password database di kode** atau di repo.

## Ringkasan

- Satu `Pool` untuk seluruh aplikasi; alamat dari `process.env.DATABASE_URL`.
- `pool.query(sql, [nilai])` → `rows`, `rowCount`. Nilai dari luar **selalu** lewat `$1, $2, ...`.
- `RETURNING *` untuk mendapatkan data baru beserta id-nya.
- Terjemahkan `error.code` (23505, 23503, 22P02, ...) menjadi status HTTP yang tepat.
- Transaksi: `pool.connect()` → `BEGIN` → ... → `COMMIT`/`ROLLBACK` → `release()`.

## Lanjut

- Praktikum: [PostgreSQL dasar](../../../materi-praktikum/03-latihan-database/soal/01-postgresql-dasar.md)
  dan [Sequelize ORM](../../../materi-praktikum/03-latihan-database/soal/02-sequelize-orm.md).
- Untuk jalur cadangan data: [konsep NoSQL dan MongoDB](../../04-database-nosql-mongodb/01-konsep-nosql-dan-mongodb/teori.md)
  (ditunda di rencana, baca kalau sempat).
- Topik berikutnya: [Hash password dan JWT](../../05-authentication-jwt/01-hash-password-dan-jwt/teori.md).
