# Kunci Jawaban: Node dan PostgreSQL

Perilaku `pg` (tipe hasil, kode error, injection, transaksi) sudah dicek dengan `pg` 8 dan
PostgreSQL 16.

---

## Soal 1

Contoh: membuka koneksi database seperti memanggil taksi dari pangkalan yang jauh; butuh waktu
setiap kali. Pool seperti rental mobil di parkiran kantor: beberapa mobil (koneksi) sudah siap,
dipinjam saat perlu, dikembalikan setelah selesai.

Kalau `new Pool(...)` ada di setiap handler, setiap request membuat kolam baru beserta koneksi
baru. Aplikasi menjadi lambat, dan jumlah koneksi ke database cepat melewati batas sehingga
database menolak koneksi baru.

## Soal 2

a. SQL yang terbentuk:

```sql
SELECT * FROM users WHERE email = 'admin@toko.id' --' AND password_hash = '...'
```

Semua setelah `--` dianggap komentar, jadi pengecekan password **hilang**. Kalau akun admin
ada, penyerang masuk sebagai admin tanpa tahu password-nya.

b. Masalah lain:

- Membandingkan `password_hash` dengan password mentah: password tidak pernah di-hash, atau
  hash dibandingkan dengan cara yang salah. Seharusnya ambil user berdasarkan email, lalu
  `bcrypt.compare(password, user.password_hash)` (topik berikutnya).
- `SELECT *` mengambil semua kolom, termasuk hash password, padahal tidak perlu.
- Tidak ada `try/catch` + `next(error)` untuk handler async di Express 4.
- Tidak ada validasi bahwa `email` dan `password` berupa teks yang terisi.

c.

```javascript
const { rows } = await pool.query(
  "SELECT id, email, password_hash FROM users WHERE email = $1",
  [email],
);
```

## Soal 3

`hasil.rows` = `[]` dan `hasil.rowCount` = `0`. Tidak ada error.

Repository sebaiknya mengembalikan array kosong untuk pencarian banyak data, atau `null` untuk
pencarian satu data (`rows[0] ?? null`), supaya controller bisa membalas 200 dengan daftar
kosong atau 404.

## Soal 4

`target` = **`"29000010000"`** (teks). `SUM` menghasilkan tipe `numeric`, yang dikembalikan `pg`
sebagai teks `"290000"`, lalu `+` menggabungkannya dengan 10000.

```javascript
const omzet = Number(rows[0].omzet);
const target = omzet + 10000; // 300000
```

Cara lain: ubah tipenya di SQL, misalnya `SELECT SUM(total)::int AS omzet ...`, untuk nilai
yang dipastikan tidak melebihi batas integer.

## Soal 5

a. **409** Conflict
b. **400** Bad Request (lebih baik lagi, validasi id di controller sebelum query)
c. **400** atau **404** ("Pelanggan tidak ditemukan")
d. **500** atau **503** Service Unavailable

## Soal 6

a. Pesanan tersimpan tanpa detail barang (pesanan "kosong"), atau stok berkurang tanpa pesanan
   tercatat. Data tidak konsisten, dan sulit dibersihkan.

b.

```javascript
const client = await pool.connect();
try {
  await client.query("BEGIN");
  // 1. INSERT pesanan ... RETURNING id
  // 2. INSERT detail_pesanan untuk setiap barang
  // 3. UPDATE produk SET stok = stok - jumlah WHERE id = ... AND stok >= jumlah
  //    (kalau baris yang berubah 0 → stok kurang → throw)
  await client.query("COMMIT");
} catch (error) {
  await client.query("ROLLBACK");
  throw error;
} finally {
  client.release();
}
```

c. `pool.query` bisa memakai koneksi berbeda di setiap panggilan. `BEGIN` di koneksi A,
   `INSERT` di koneksi B, dan `COMMIT` di koneksi C tidak membentuk satu transaksi. Transaksi
   hanya berlaku di dalam satu koneksi.

## Soal 7

Setiap request meminjam satu koneksi dari pool, tapi tidak pernah mengembalikannya. Setelah
semua koneksi di pool terpinjam (bawaan `pg` adalah 10), request berikutnya menunggu koneksi
yang tidak akan pernah kembali. Semua request menggantung. Perbaikan: `client.release()` di
blok `finally`.

## Soal 8

`$n` hanya untuk **nilai**, bukan nama kolom. `ORDER BY $1` dengan nilai `'harga'` berarti
"urutkan berdasarkan teks `'harga'`", yang sama untuk semua baris. Query tetap jalan tanpa error,
tapi hasilnya tidak terurut sama sekali (dicoba dengan `'total'`: urutan id yang keluar
`1, 3, 4, 5, 2`, bukan urut total).

Cara aman: cocokkan dengan daftar yang diizinkan, lalu masukkan nama kolom dari daftar itu
(bukan dari input):

```javascript
const KOLOM_URUT = { harga: "harga", nama: "nama", terbaru: "dibuat_pada" };
const kolom = KOLOM_URUT[req.query.urut] ?? "id";
const sql = `SELECT id, nama, harga FROM produk ORDER BY ${kolom}`;
```

Yang masuk ke SQL hanya nilai dari object `KOLOM_URUT` yang kamu tulis sendiri, jadi input
pengguna tidak pernah langsung menjadi bagian SQL.
