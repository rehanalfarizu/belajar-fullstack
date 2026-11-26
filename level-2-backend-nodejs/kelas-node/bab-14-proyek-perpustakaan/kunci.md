# Kunci Bab 14. Proyek: API Perpustakaan

[Kembali ke materi](materi.md)

Kode lengkap: [`kunci-kode/perpustakaan-api/src/`](kunci-kode/perpustakaan-api/src/). Semua uji di `latihan/perpustakaan-api/uji/`
lulus dengan kode ini. Bandingkan **setelah** tahapmu lulus. Kodemu tidak harus sama, yang penting ujinya
lulus dan kamu bisa menjelaskan alasannya.

## Keputusan desain dan alasannya

**Satu middleware validasi** (`bersama/validasi.mjs`). Hasil bersih disimpan di `req.valid.body`,
`req.valid.query`, dan `req.valid.params`, karena `req.query` tidak bisa diganti di Express 5. Rute hanya
membaca dari `req.valid`, sehingga tidak mungkin memakai data yang belum divalidasi secara tidak sengaja.

**`WHERE` dinamis yang tetap aman** (`buku.repository.mjs`):

```js
if (cari) {
  nilai.push(`%${cari}%`);
  syarat.push(`(judul ILIKE $${nilai.length} OR penulis ILIKE $${nilai.length})`);
}
```

Teks SQL hanya disusun dari potongan tetap yang ditulis programmer. Nilai dari pengguna hanya masuk ke
array `nilai`, lalu dikirim sebagai parameter. Untuk `PATCH`, nama kolom disaring dengan daftar
`BOLEH_DIUBAH`, jadi kolom yang tidak ada di daftar tidak mungkin masuk ke SQL.

**Error dilempar, bukan dikirim.** `wajibLogin`, `izinkan`, dan semua layanan melempar `ErrorHttp`.
Satu penangan error di `app.mjs` mengubahnya menjadi respons. Rute jadi pendek dan seragam.

**Repository menerima `db`, bukan meng-import `pool`.** `buatRepoPeminjaman(db)` bisa diberi `pool`
(untuk query biasa) atau `client` transaksi (di dalam `transaksi(async (db) => ...)`). Itulah jawaban
pertanyaan pemanasan bab 13: service menentukan batas transaksi, repository hanya menjalankan SQL di
koneksi yang diberikan.

**Anggota tidak bisa meminjam atas nama orang lain.** `anggotaId` dari body hanya dipakai kalau yang
meminta adalah petugas. Untuk anggota, nilainya diganti `req.pengguna.anggotaId`.

**Status dihitung, bukan disimpan.** `terlambat` tergantung tanggal hari ini, jadi dihitung dengan `CASE`
setiap kali dibaca. Kalau disimpan sebagai kolom, harus ada proses yang memperbaruinya setiap tengah malam,
dan datanya bisa basi.

**Laporan dengan satu query.** Lima sub-query dalam satu `SELECT` = satu perjalanan ke database, bukan lima.

**Anggota tanpa service.** Fitur anggota belum punya aturan bisnis, jadi routes memanggil repository
langsung (bab 13.5). Begitu ada aturan (misalnya "NIM harus sesuai prodi"), barulah dibuat service.

## Yang sengaja belum ada

Semua ini dibahas di Kelas Fullstack dan Kelas Expert. Coba pikirkan cara membuatnya sebagai latihan
tambahan:

- Mendaftar akun lewat API (sekarang akun dibuat lewat seed).
- Pembatas laju untuk `/auth/login` (bab 5 Level 3).
- Log setiap request ke file, dan *request id* untuk melacak error.
- *Migration* untuk mengubah struktur tabel tanpa menghapus data.
- Mengunggah gambar sampul buku.
