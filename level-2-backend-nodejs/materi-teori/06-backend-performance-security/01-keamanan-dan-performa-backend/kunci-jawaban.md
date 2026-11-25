# Kunci Jawaban: Keamanan dan Performa Backend

---

## Soal 1

1. **Password database di kode** (dan kemungkinan ikut masuk Git). Pindahkan ke
   `process.env.DATABASE_URL`.
2. **SQL injection**: `req.query.kota` disambung langsung ke SQL. Pakai `$1`.
3. **`SELECT *` dari tabel users**: ikut mengirim `password_hash` dan data pribadi ke klien.
   Pilih kolom yang perlu saja.
4. **Tanpa autentikasi**: daftar user bisa dibaca siapa saja.
5. **Tanpa paginasi**: kalau ada 100.000 user, semuanya dikirim sekaligus.
6. **Error handler membocorkan `err.message` dan `err.stack`** ke klien.
7. **Handler async tanpa `try/catch` + `next(error)`** di Express 4: error database membuat
   request menggantung.

## Soal 2

Tanpa batas, penyerang bisa mencoba ribuan sampai jutaan password secara otomatis (*brute
force*) sampai ada yang cocok, terutama untuk password lemah. Pembatasan membuat serangan ini
terlalu lambat untuk berhasil. Status yang dikirim: **429 Too Many Requests**.

## Soal 3

```sql
SELECT id, nama, harga FROM produk ORDER BY id LIMIT 25 OFFSET 75;
```

Halaman ke-4 melewati 3 × 25 = 75 baris pertama. Batas maksimal `per_halaman` mencegah
seseorang meminta `per_halaman=1000000`, yang membuat server dan database bekerja sangat berat
(sengaja atau tidak), dan bisa menjadi cara melumpuhkan layanan.

## Soal 4

a. Index seperti daftar indeks di belakang buku: kata kunci beserta nomor halamannya. Untuk
   mencari satu topik, kamu langsung ke halaman yang tepat tanpa membaca seluruh buku.
b. **`pelanggan_id`**, karena halaman itu mencari `WHERE pelanggan_id = $1`. Index gabungan
   `(pelanggan_id, dibuat_pada)` lebih baik lagi kalau riwayatnya diurutkan berdasarkan waktu.
c. Setiap index memakan ruang penyimpanan dan harus ikut diperbarui setiap kali ada `INSERT`,
   `UPDATE`, atau `DELETE`, sehingga penulisan data menjadi lebih lambat. Index hanya berguna
   untuk kolom yang memang sering dipakai di `WHERE`, `JOIN`, atau `ORDER BY`.

## Soal 5

a. **51 query**: 1 untuk produk + 50 untuk kategori (N+1).

b.

```sql
SELECT p.*, k.nama AS kategori
FROM produk p
JOIN kategori k ON k.id = p.kategori_id
LIMIT 50;
```

(Pakai `LEFT JOIN` kalau ada produk tanpa kategori.)

## Soal 6

Dengan `*`, situs **mana pun** boleh memanggil API-mu dari browser. Untuk API dengan login, ini
membuka peluang situs lain memanfaatkan sesi pengguna yang sedang login. (Untuk permintaan yang
membawa cookie, browser bahkan menolak `*`.)

Pengaturan yang tepat: izinkan hanya `https://catatan-rina.vercel.app` (ditambah
`http://localhost:5173` saat pengembangan), sebaiknya dibaca dari variabel lingkungan.

## Soal 7

**Ukur dulu.** Catat durasi setiap request, cari endpoint mana yang lambat, lalu periksa
penyebabnya: query tanpa index (`EXPLAIN ANALYZE`), N+1 query, data tanpa paginasi, atau
pemanggilan berurutan yang bisa paralel. Cache menambah kerumitan baru (data basi, kapan harus
dihapus) dan sering hanya menutupi masalah yang sebenarnya sederhana.
