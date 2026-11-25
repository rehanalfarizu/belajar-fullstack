# Kunci Jawaban: Laravel di Production

Aturan `APP_DEBUG`, `config:cache`, dan `env()` dicocokkan dengan dokumentasi Laravel 13
(Configuration). Langkah deploy mengikuti dokumentasi Deployment Laravel.

---

## Soal 1

- `APP_ENV=local`: aplikasi berperilaku seperti di laptop. Fitur dan pengecekan khusus production
  tidak aktif. Harus `production`.
- `APP_DEBUG=true`: error menampilkan stack trace dan bisa membocorkan konfigurasi sensitif. Harus
  `false`.
- `APP_KEY` kosong: enkripsi dan session tidak bisa berjalan, sehingga aplikasi error. Isi dengan
  kunci yang dibuat sekali dan disimpan aman.
- `APP_URL=http://localhost`: tautan yang dibuat Laravel (misalnya di email) mengarah ke localhost.
  Harus alamat asli dengan `https://`.

## Soal 2

Semua file proyek bisa diminta lewat URL, misalnya `https://perpus.contoh.id/.env` (berisi password
database, `APP_KEY`, kunci layanan lain), `storage/logs/laravel.log`, atau `composer.json`
(mengungkap versi library). Dengan web root `public/`, hanya `index.php` dan aset yang bisa diakses.

## Soal 3

1. `composer install --no-dev --optimize-autoloader`: memasang library tanpa paket khusus
   development, dan mempercepat pemuatan class.
2. `npm run build`: membuat file CSS dan JavaScript production dengan Vite.
3. `php artisan migrate --force`: menjalankan migration baru. `--force` melewati konfirmasi di
   production. Siapkan backup sebelumnya.
4. `php artisan optimize`: membuat cache konfigurasi, route, view, dan event supaya aplikasi lebih
   cepat.

(Urutan 1 dan 2 boleh tertukar. `optimize` dijalankan setelah konfigurasi final.)

## Soal 4

Konfigurasi sudah di-cache (`optimize` atau `config:cache`). Setelah itu `.env` tidak dibaca lagi,
jadi perubahan tidak terlihat. Jalankan `php artisan optimize` (atau `config:cache`) lagi untuk
membuat cache baru. (Kalau ada queue worker, restart juga.)

## Soal 5

User web server tidak punya izin menulis ke `storage/` (dan mungkin `bootstrap/cache/`). Laravel
gagal menulis log, cache, atau session.

`chmod -R 777` memberi semua user di server izin membaca, menulis, **dan menjalankan** semua file
proyek. Kalau ada celah lain, penyerang bisa mengubah kode atau menaruh file berbahaya. Yang benar:
berikan izin tulis hanya ke `storage/` dan `bootstrap/cache/` untuk user web server.

## Soal 6

Belum ada **queue worker** yang berjalan di server (`php artisan queue:work`, dijaga oleh process
manager seperti Supervisor). Tugas hanya masuk antrean tanpa pernah dikerjakan. Setelah setiap
deploy, jalankan `php artisan queue:restart` supaya worker memuat kode terbaru.

## Soal 7

- Kapan terakhir backup itu **dicoba dipulihkan**, dan berhasil?
- Di mana backup disimpan? Kalau di server yang sama, backup ikut hilang saat server rusak.
- Berapa lama backup disimpan, dan siapa yang diberi tahu kalau backup gagal?
