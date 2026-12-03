# Kunci Jawaban: Aplikasi di Production

Middleware log, header `Cache-Control`, dan ukuran hasil gzip sudah dicoba langsung dengan Express
dan hasil build Vite.

---

## Soal 1

**Ukur dulu** sebelum memilih obat. Buka tab Network (dengan throttling HP) untuk melihat apakah
yang lambat adalah unduhan file (gambar, JavaScript) atau request API. Jalankan Lighthouse. Lihat
log waktu backend untuk endpoint katalog. Kalau ternyata penyebabnya gambar poster 3 MB, Redis
tidak membantu sama sekali.

## Soal 2

a. `GET /api/film/12/jadwal` (sekitar 2,4 detik, konsisten). Dugaan: query tanpa index di kolom
   `film_id`, N+1 query (query terpisah untuk setiap jadwal), atau mengambil terlalu banyak data.
   Periksa query-nya dengan `EXPLAIN ANALYZE`.
b. `POST /api/pesanan` dengan status 500. Cari pesan error di log pada waktu yang sama, lalu
   reproduksi di laptop. Error 500 berarti ada pengguna yang gagal memesan, jadi ini sebaiknya
   diselidiki lebih dulu daripada masalah kecepatan.

## Soal 3

Body login berisi **password** pengguna dalam bentuk asli. Log disimpan di platform, bisa dibaca
siapa pun yang punya akses dashboard, dan kadang dikirim ke layanan lain. Password yang tercatat di
log sama bocornya dengan password yang disimpan tanpa hash. Catat hanya yang perlu (misalnya email
dan hasil berhasil/gagal), jangan isi body, token, atau cookie.

## Soal 4

Nama `index-a1b2c3.js` berasal dari isi file. Kalau isinya berubah, namanya juga berubah, jadi file
dengan nama itu tidak akan pernah berbeda isinya, dan aman disimpan lama. `index.html` selalu
bernama sama dan berisi tautan ke nama file JavaScript terbaru.

Kalau `index.html` di-cache satu tahun, browser pengguna terus memakai `index.html` lama yang
menunjuk ke file JavaScript lama. Pengguna tidak mendapat versi baru setelah deploy (atau mendapat
halaman rusak kalau file lama sudah dihapus dari server).

## Soal 5

a. Paling lama 10 menit setelah ditambahkan, saat cache kedaluwarsa dan backend mengambil ulang dari
   database. Sampai saat itu, pengguna melihat daftar lama.
b. Hapus (atau perbarui) cache kategori di endpoint yang menambah, mengubah, atau menghapus
   kategori. Alternatif: perpendek masa cache kalau data boleh sedikit basi.

## Soal 6

**Tidak cukup.** Kompresi memperkecil ukuran transfer, tapi server tetap membaca 5.000 baris dari
database, membuat JSON besar, dan mengompresinya. Browser tetap harus membaca 2 MB data dan
React tetap harus menggambar 5.000 film. Pengguna hanya melihat sebagian kecil di layar. Perbaikan
utamanya adalah **paginasi** (misalnya 20 per halaman), dan kompresi menjadi tambahan.

## Soal 7

Simpan pesanan, langsung jawab `201`, lalu kirim email **di latar belakang**. Pengguna tidak perlu
menunggu email terkirim untuk tahu pesanannya berhasil, dan kegagalan email tidak membatalkan
pesanan. Di aplikasi yang lebih serius, tugas email dimasukkan ke antrean (*queue*) yang bisa
mencoba ulang kalau gagal. Catat kegagalan email di log supaya bisa ditindaklanjuti.
