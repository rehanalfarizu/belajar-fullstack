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

## Pengaman login (di luar uji, tapi wajib di aplikasi sungguhan)

Uji tahap 2 tidak memeriksa tiga hal di bawah ini. Kunci tetap memakainya karena tanpa ketiganya login
mudah diserang.

**Hash palsu untuk email yang tidak terdaftar** (`auth/auth.routes.mjs`). Versi pendek
`if (!p || !(await cocokkanPassword(...)))` berhenti di `!p` kalau email tidak ada, jadi scrypt yang lambat
tidak pernah dijalankan. Respons untuk email tak terdaftar jadi lebih cepat. Penyerang cukup mengukur
waktunya untuk tahu email mana yang terdaftar, walaupun pesannya sama. Solusinya: selalu jalankan
`cocokkanPassword`, dengan `HASH_PALSU` kalau penggunanya tidak ada. Hash itu dibuat sekali saat modul
dimuat.

**Pembatas laju di login** (`bersama/batasi.mjs`). Ini `batasi` dari bab 5 Level 3, dengan dua tambahan:
`kunci(req)` untuk memilih siapa yang dihitung, dan pembersihan catatan lama. Login dihitung per pasangan
IP + email, 5 percobaan per 15 menit, lalu 429 dengan header `Retry-After`. Pembatas dibuat di dalam
`buatRuteAuth()`, jadi setiap app (termasuk setiap file uji) punya hitungan sendiri.

Keterbatasannya masih sama dengan bab 5: hitungan hilang saat server restart dan tidak dibagi antar
beberapa server. Satu IP yang mencoba banyak email berbeda juga tidak tertahan. Di produksi dipakai
penyimpanan bersama seperti Redis dan batas tambahan per IP (Kelas Expert).

**Gagal cepat saat server dinyalakan** (`server.mjs`). Kalau `JWT_SECRET` kosong atau kurang dari 32
karakter, atau `DATABASE_URL` kosong, server menolak menyala dan menyebut apa yang kurang. Tanpa ini,
server tampak sehat, lalu baru error saat orang pertama login. Pemeriksaan ada di `server.mjs`, bukan
`app.mjs`, karena uji memakai `buatApp()` dan menyetel env-nya sendiri.

## Yang sengaja belum ada

Coba pikirkan cara membuatnya sebagai latihan tambahan. Semua dibahas di kelas berikutnya:

- Mendaftar akun lewat API (sekarang akun dibuat lewat seed).
- *Migration* untuk mengubah struktur tabel tanpa menghapus data:
  [Kelas Fullstack](../../integrasi/README.md) bab 08.
- Log terstruktur setiap request dan *request id* untuk melacak error:
  [Kelas Expert](../../../08-software-engineering/lanjutan/README.md) bab 06.
- TypeScript: proyek ini dipindah ke TypeScript di
  [Kelas Fullstack](../../integrasi/README.md) bab 00.
- Mengunggah gambar sampul buku: Kelas Fullstack bab 04.
