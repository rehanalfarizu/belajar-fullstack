# Laravel di Production: Dari `php artisan serve` ke Server Sungguhan

> Waktu baca: 20 menit. Prasyarat: [mengenal Laravel](../../02-setup-laravel/01-mengenal-laravel/teori.md)
> (terutama `.env` dan `config:cache`). Konsep umum deployment juga dibahas di
> [Level 4: deployment](../../../../level-4-fullstack-integrasi/materi-teori/05-deployment/01-dari-laptop-ke-internet/teori.md).

## Kenapa ini penting

`php artisan serve` hanya untuk laptop. Di server sungguhan, ada web server, pengaturan production,
izin folder, dan proses latar belakang. Kesalahan kecil di sini bisa berakibat besar: `APP_DEBUG`
yang lupa dimatikan bisa membocorkan password database ke siapa pun yang memicu error.

## Analogi: membuka toko setelah latihan di rumah

Di rumah kamu boleh menaruh barang di mana saja dan mencoba resep berkali-kali. Saat membuka toko,
pintu belakang dikunci, gudang tidak boleh dimasuki pembeli, kasir harus siap sejak pagi, dan ada
yang bertugas mengantar pesanan di belakang layar.

## 1. Empat variabel yang wajib benar

```
APP_ENV=production
APP_DEBUG=false
APP_KEY=base64:...        # dibuat sekali, disimpan aman, tidak diganti sembarangan
APP_URL=https://perpus.contoh.id
```

- **`APP_DEBUG=false`**: dokumentasi Laravel menegaskan nilai ini harus selalu `false` di production.
  Kalau `true`, halaman error bisa memperlihatkan konfigurasi sensitif.
- **`APP_KEY`**: dipakai untuk enkripsi dan session. Hilang atau berganti = semua pengguna logout dan
  data terenkripsi tidak bisa dibuka.
- **`APP_URL`**: dipakai untuk membuat tautan (misalnya di email reset password).

Ditambah koneksi database (`DB_*`), mail, dan layanan lain. Semua diisi di server atau dashboard
hosting, tidak di Git.

## 2. Web root harus `public/`

Web server (Nginx, Apache, atau panel hosting) harus diarahkan ke folder **`public/`**, bukan ke
folder proyek. Di dalam `public/` hanya ada `index.php` dan aset. Kalau web root diarahkan ke folder
proyek, orang bisa mencoba membuka `https://situsmu/.env` dan membaca semua rahasiamu.

## 3. Langkah deploy

```bash
composer install --no-dev --optimize-autoloader   # tanpa library khusus development
npm ci && npm run build                           # aset Vite untuk production
php artisan migrate --force                       # --force wajib di production
php artisan optimize                              # cache config, route, view, event
php artisan storage:link                          # sekali, kalau ada file unggahan publik
```

- `migrate --force`: di production, Laravel meminta konfirmasi sebelum migrasi. `--force` dipakai
  di script otomatis. Selalu siapkan **backup** sebelum migrasi.
- `optimize` membuat cache konfigurasi. Ingat aturan dari topik setup: setelah ini, `.env` tidak
  dibaca lagi, jadi `env()` di luar `config/` akan gagal. Kalau `.env` diubah, jalankan
  `php artisan optimize` (atau `config:cache`) lagi.

### Izin folder

Laravel perlu menulis ke `storage/` (log, cache, session, file unggahan) dan `bootstrap/cache/`.
Kalau keduanya tidak bisa ditulis oleh user web server, muncul error 500 dengan pesan seperti
"Permission denied". Jangan menyelesaikannya dengan `chmod 777` untuk seluruh proyek. Berikan izin
tulis hanya ke dua folder itu untuk user web server.

## 4. Pilihan hosting

| Jenis | Contoh | Cocok untuk |
|---|---|---|
| Shared hosting (cPanel) | Hosting lokal murah | Belajar deploy, proyek kecil. Sering terbatas: tidak bisa menjalankan queue worker, akses terminal terbatas |
| PaaS | Laravel Cloud, Railway, Render | Deploy dari Git dengan sedikit konfigurasi server |
| VPS | DigitalOcean, server lokal | Kontrol penuh; kamu sendiri yang mengatur Nginx, PHP, keamanan, dan update |

Untuk portofolio, pilih yang bisa kamu jelaskan. "Saya deploy di VPS dengan Nginx dan PHP-FPM, web
root ke `public/`, deploy dengan script" adalah cerita interview yang bagus.

## 5. Proses di belakang layar

- **Queue worker** (`php artisan queue:work`): menjalankan tugas di latar belakang, misalnya
  mengirim email, supaya pengguna tidak menunggu. Di server harus dijalankan terus oleh process
  manager (misalnya Supervisor), dan **di-restart setelah deploy** (`php artisan queue:restart`)
  supaya memakai kode terbaru.
- **Scheduler**: tugas terjadwal (misalnya mengirim pengingat jatuh tempo setiap pagi) didaftarkan
  di kode, lalu server menjalankan `php artisan schedule:run` setiap menit lewat cron.

## 6. HTTPS, log, dan health check

- Pakai **HTTPS** (sertifikat gratis dari Let's Encrypt atau dari platform). Kalau aplikasi berada
  di belakang load balancer atau proxy, atur *trusted proxies* supaya Laravel tahu request aslinya
  HTTPS dan membuat tautan `https://`.
- **Log** ada di `storage/logs/`. Baca log sebelum menebak-nebak penyebab error.
- Laravel menyediakan route health check `/up` (diatur di `bootstrap/app.php`). Pakai untuk memantau
  apakah aplikasi hidup.

## 7. Backup

Data production tidak bisa dibuat ulang dari kode. Pastikan ada backup database otomatis dan
**pernah dicoba dipulihkan**. Backup yang tidak pernah dicoba bisa saja tidak berguna saat
dibutuhkan.

## Daftar periksa sebelum go-live

- [ ] `APP_ENV=production`, `APP_DEBUG=false`, `APP_KEY` terisi dan aman, `APP_URL` benar.
- [ ] Web root ke `public/`. `https://situsmu/.env` tidak bisa dibuka.
- [ ] `composer install --no-dev`, aset sudah di-build.
- [ ] Migration dijalankan, backup tersedia.
- [ ] `php artisan optimize` dijalankan; tidak ada `env()` di luar `config/`.
- [ ] `storage/` dan `bootstrap/cache/` bisa ditulis, tanpa `chmod 777`.
- [ ] Queue worker dan scheduler berjalan (kalau dipakai).
- [ ] HTTPS aktif. `/up` menjawab.

## Kesalahan umum

- `APP_DEBUG=true` di production.
- Web root diarahkan ke folder proyek.
- Mengubah `.env` di server tapi lupa membuat ulang cache konfigurasi.
- `chmod -R 777` untuk seluruh proyek.
- Lupa me-restart queue worker setelah deploy, sehingga worker menjalankan kode lama.
- Tidak punya backup, atau backup yang tidak pernah dicoba.

## Ringkasan

- Production butuh `APP_ENV=production`, `APP_DEBUG=false`, `APP_KEY` yang aman, dan `APP_URL` benar.
- Web root selalu `public/`.
- Deploy: `composer install --no-dev`, build aset, `migrate --force`, `optimize`.
- `storage/` dan `bootstrap/cache/` harus bisa ditulis.
- Queue worker dan scheduler dijalankan oleh server, dan worker di-restart setiap deploy.
- HTTPS, log, health check `/up`, dan backup yang teruji.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [10-deploy-hosting](../../../materi-praktikum/10-deploy-hosting/TUGAS.md) soal 01–03.
- Referensi lengkap: [README.md](../README.md).
- Jalur berikutnya: [Vue](../../../../level-3-frontend-vue/materi-teori/00-mulai-di-sini.md).
