# Bab 9. Node.js + PostgreSQL

> Prasyarat: [Bab 6](../bab-06-validasi-zod/materi.md) dan [Bab 8](../bab-08-sql-relasi/materi.md). Kode contoh di folder [`contoh/`](contoh/), file
> latihan di [`latihan/`](latihan/).

Bab ini menyambungkan Express ke PostgreSQL. Paket yang dipakai: `pg` (*node-postgres*).

Contoh dijalankan dari folder `lessons/06-backend/nodejs` supaya `.env` terbaca:

```bash
npm run seed
node --env-file=.env bab-09-node-dan-postgresql/contoh/01-query.mjs
```

## 9.1 Pool dan query berparameter

Kode: `contoh/db.mjs`

```js
import pg from "pg";

// Kolom DATE dibaca sebagai teks "2026-11-24", bukan objek Date (supaya tidak tergeser zona waktu).
pg.types.setTypeParser(1082, (teks) => teks);

export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
```

Membuka koneksi ke database itu lambat. **Pool** menyimpan beberapa koneksi yang sudah terbuka dan
meminjamkannya ke setiap query. Satu aplikasi cukup punya satu pool, dibuat sekali di `db.mjs` lalu
di-import di mana pun.

Kode: `contoh/01-query.mjs`

```js
import { pool } from "./db.mjs";

const { rows } = await pool.query(
  "SELECT id, judul, stok FROM buku WHERE kategori = $1 AND stok >= $2 ORDER BY id",
  ["nonfiksi", 3],
);
console.log(rows);

const { rows: [satu], rowCount } = await pool.query("SELECT judul FROM buku WHERE id = $1", [99]);
console.log(satu, rowCount);

await pool.end();
```

### Hasilnya

```
[
  { id: 8, judul: 'Filosofi Teras', stok: 4 },
  { id: 9, judul: 'Atomic Habits', stok: 3 }
]
undefined 0
```

| Kode | Arti |
|---|---|
| `pool.query(sql, [nilai])` | Jalankan query. Hasilnya objek dengan `rows` (array baris) dan `rowCount`. |
| `$1`, `$2` | **Tempat** untuk nilai. Nilainya dikirim terpisah di array kedua, sesuai urutan. |
| `rows: [satu]` | *Destructuring* elemen pertama. `undefined` kalau tidak ada baris. |
| `pool.end()` | Tutup semua koneksi. Hanya untuk skrip yang selesai. Server tidak memanggilnya. |

## 9.2 SQL injection

Kode: `contoh/02-injeksi.mjs`

```js
import { pool } from "./db.mjs";

// Bayangkan nilai ini datang dari form login atau query ?nim=...
const nim = "x' OR '1'='1";

// SALAH: nilai ditempel ke teks SQL
const bahaya = await pool.query(`SELECT nama, nim FROM anggota WHERE nim = '${nim}'`);
console.log("Ditempel:", bahaya.rowCount, "baris bocor");

// BENAR: nilai dikirim terpisah sebagai parameter
const aman = await pool.query("SELECT nama, nim FROM anggota WHERE nim = $1", [nim]);
console.log("Parameter:", aman.rowCount, "baris");

await pool.end();
```

### Hasilnya

```
Ditempel: 6 baris bocor
Parameter: 0 baris
```

Dengan menempel nilai ke teks, query yang dijalankan menjadi:

```sql
SELECT nama, nim FROM anggota WHERE nim = 'x' OR '1'='1'
```

`'1'='1'` selalu benar, jadi **semua** anggota bocor. Dengan cara yang sama, penyerang bisa melewati login,
membaca tabel lain, atau menghapus data. *SQL injection* termasuk celah keamanan web yang paling sering
dieksploitasi.

**Aturan tanpa pengecualian:** nilai dari luar **selalu** lewat `$1`, `$2`, dan seterusnya. Database
memperlakukannya sebagai data, bukan sebagai bagian dari perintah. Template string `${...}` di dalam SQL
adalah tanda bahaya saat *code review*.

## 9.3 Transaksi

Meminjam buku = dua perubahan: stok berkurang **dan** catatan peminjaman bertambah. Kalau yang pertama
berhasil tapi yang kedua gagal, stok berkurang tanpa catatan dan buku "hilang". **Transaksi** menjamin
semua perubahan berhasil bersama, atau semuanya dibatalkan.

Kode: `contoh/03-transaksi.mjs`

```js
import { pool } from "./db.mjs";

async function pinjam(anggotaId, bukuId) {
  const client = await pool.connect();          // satu koneksi khusus untuk transaksi ini
  try {
    await client.query("BEGIN");
    const kurangi = await client.query(
      "UPDATE buku SET stok = stok - 1 WHERE id = $1 AND stok > 0 RETURNING judul, stok",
      [bukuId],
    );
    if (kurangi.rowCount === 0) throw new Error("Stok habis");
    const { rows: [catatan] } = await client.query(
      `INSERT INTO peminjaman (anggota_id, buku_id, tanggal_pinjam, jatuh_tempo)
       VALUES ($1, $2, CURRENT_DATE, CURRENT_DATE + 7) RETURNING id`,
      [anggotaId, bukuId],
    );
    await client.query("COMMIT");
    return { peminjaman: catatan.id, ...kurangi.rows[0] };
  } catch (error) {
    await client.query("ROLLBACK");             // batalkan SEMUA perubahan di atas
    throw error;
  } finally {
    client.release();                           // kembalikan koneksi ke pool
  }
}

console.log(await pinjam(6, 4));                // Anak Semua Bangsa, stok 1
try {
  await pinjam(6, 4);                           // stok sudah 0
} catch (error) {
  console.log("Gagal:", error.message);
}
try {
  await pinjam(99, 1);                          // anggota tidak ada
} catch (error) {
  console.log("Gagal:", error.code, error.message);
}
const { rows } = await pool.query("SELECT stok FROM buku WHERE id = 1");
console.log("Stok Laskar Pelangi tetap:", rows[0].stok);

await pool.end();
```

### Hasilnya

```
{ peminjaman: 11, judul: 'Anak Semua Bangsa', stok: 0 }
Gagal: Stok habis
Gagal: 23503 insert or update on table "peminjaman" violates foreign key constraint "peminjaman_anggota_id_fkey"
Stok Laskar Pelangi tetap: 3
```

Percobaan ketiga: stok Laskar Pelangi sudah dikurangi, lalu `INSERT` gagal karena anggota 99 tidak ada
(kode `23503`). `ROLLBACK` membatalkan pengurangan stok, jadi stoknya tetap 3.

| Kode | Arti |
|---|---|
| `pool.connect()` | Pinjam **satu** koneksi. Transaksi harus memakai koneksi yang sama dari `BEGIN` sampai `COMMIT`. |
| `BEGIN` / `COMMIT` / `ROLLBACK` | Mulai, simpan semua, batalkan semua |
| `finally { client.release() }` | Kembalikan koneksi apa pun yang terjadi. Lupa ini, pool kehabisan koneksi dan server macet. |
| `WHERE id = $1 AND stok > 0` | Pengecekan dan pengurangan dalam **satu** perintah |

Kenapa tidak `SELECT stok` dulu lalu `if (stok > 0) UPDATE`? Kalau dua orang meminjam buku terakhir di
saat yang hampir bersamaan, keduanya bisa membaca `stok = 1` sebelum salah satunya mengurangi, lalu
keduanya berhasil, dan stok menjadi -1 (atau ditolak `CHECK`, sehingga satu orang mendapat error 500).
Dengan `UPDATE ... WHERE stok > 0`, database yang mengantrekan keduanya: yang kedua mendapat `rowCount` 0.
Uji Level 3 memeriksa ini dengan 5 permintaan bersamaan.

## 9.4 Kode error PostgreSQL

Setiap error dari database punya `error.code`:

| Kode | Arti | Jawaban API yang tepat |
|---|---|---|
| `23505` | UNIQUE dilanggar (NIM sudah ada) | 409 |
| `23503` | Foreign key dilanggar | 404 (yang dirujuk tidak ada) atau 409 (masih dirujuk) |
| `23514` | CHECK dilanggar | 400 atau 409 |
| `22P02` | Format salah (misalnya `'abc'` untuk kolom integer) | 400, tapi seharusnya sudah dicegah Zod |

## Kesalahan umum

- Template string di SQL.
- Membuat `new Pool()` di setiap request.
- Transaksi dengan `pool.query` (setiap query bisa dapat koneksi berbeda, jadi `BEGIN` tidak berlaku).
- Lupa `client.release()`.
- Mengirim `error.message` dari PostgreSQL ke pengguna (membocorkan nama tabel dan kolom).

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.mjs`). Jalankan dari folder `lessons/06-backend/nodejs`:

```bash
npm run uji -- bab-09-node-dan-postgresql/latihan/
```

Kerjakan sampai semua uji lulus. Jangan ubah file `.test.mjs`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Lihat injeksi sendiri

File: [`latihan/00-pemanasan.mjs`](latihan/00-pemanasan.mjs)

Ketik ulang `contoh/02-injeksi.mjs`. Ganti nilai `nim` dengan `x'; DELETE FROM ulasan; --` dan pikirkan apa yang bisa terjadi di versi "ditempel". (pg menolak beberapa perintah sekaligus dalam query berparameter, tapi tidak dalam query biasa.) Tulis kesimpulanmu di `jawaban.md`.

**Selesai kalau:**
- [ ] Bisa menjelaskan kenapa `$1` aman dan template string tidak.

### Level 1: Katalog dari database

File: [`latihan/01-katalog.mjs`](latihan/01-katalog.mjs), [`latihan/01-katalog.test.mjs`](latihan/01-katalog.test.mjs)

Export `app` dengan `GET /buku` (semua buku urut judul, atau hanya satu kategori jika ada `?kategori=`; kategori tidak dikenal → 400 `{ "error": "Kategori tidak dikenal" }`) dan `GET /buku/:id` (404 `{ "error": "Buku tidak ditemukan" }`). Pakai `pool` dari `./db.mjs` dan query berparameter. Kolom yang dikirim: `id, judul, penulis, kategori, tahun, stok`.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Anggota: tambah dan hapus

File: [`latihan/02-anggota.mjs`](latihan/02-anggota.mjs), [`latihan/02-anggota.test.mjs`](latihan/02-anggota.test.mjs)

Export `app` dengan `POST /anggota` (body `{ nama, nim, prodi }` divalidasi Zod seperti bab 6; berhasil → 201 dengan baris dari `RETURNING`) dan `DELETE /anggota/:id`. Jangan memeriksa NIM ganda dengan `SELECT` lebih dulu: biarkan `INSERT` mencoba, lalu ubah error `23505` menjadi 409 `{ "error": "NIM sudah terdaftar" }`. `DELETE`: tidak ada → 404; masih punya riwayat peminjaman (`23503`) → 409 `{ "error": "Anggota masih punya riwayat peminjaman" }`; berhasil → 204. Error lain → 500 tanpa membocorkan pesan database.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Pinjam dan kembalikan dengan transaksi

File: [`latihan/03-pinjam.mjs`](latihan/03-pinjam.mjs), [`latihan/03-pinjam.test.mjs`](latihan/03-pinjam.test.mjs)

Export `app` dengan `POST /peminjaman` (body `{ anggotaId, bukuId }`) dan `POST /peminjaman/:id/kembali`. Pinjam, dalam satu transaksi: anggota tidak ada → 404 `{ "error": "Anggota tidak ditemukan" }`; buku tidak ada → 404 `{ "error": "Buku tidak ditemukan" }`; anggota sudah punya 3 pinjaman aktif → 409 `{ "error": "Batas pinjam tercapai" }`; stok 0 → 409 `{ "error": "Stok habis" }`; berhasil → 201 `{ id, anggotaId, bukuId, tanggalPinjam, jatuhTempo }` dengan jatuh tempo 7 hari setelah `CURRENT_DATE`. Kembali: tidak ada → 404; sudah dikembalikan → 409 `{ "error": "Sudah dikembalikan" }`; berhasil → 200 `{ id, tanggalKembali, terlambatHari }` dan stok bertambah 1. Setiap kegagalan tidak boleh mengubah stok. Uji juga mengirim 5 permintaan pinjam **bersamaan** untuk buku berstok 2: tepat 2 yang boleh berhasil.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- Satu `Pool` per aplikasi, `pool.query(sql, [nilai])`.
- Nilai dari luar **selalu** lewat `$1`. Tidak ada pengecualian.
- Beberapa perubahan yang harus berhasil bersama → transaksi dengan `pool.connect()`.
- Ubah kode error PostgreSQL menjadi status HTTP yang tepat.

Berikutnya: [Bab 10. Autentikasi](../bab-10-autentikasi/materi.md)
