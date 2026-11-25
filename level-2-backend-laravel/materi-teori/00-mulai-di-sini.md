# Teori Laravel per Topik

Setiap topik berisi `teori.md`, `soal-teori.md` (dijawab di kertas), dan `kunci-jawaban.md`.

**Cara contoh diperiksa:** semua contoh PHP murni (topik 1, dan perilaku `htmlspecialchars` di
topik Blade) dijalankan dengan PHP 8.3. Kode Laravel ditulis untuk **Laravel 13** dan perilakunya
dicocokkan dengan dokumentasi resmi laravel.com/docs/13.x, tapi tidak dijalankan di proyek Laravel
saat materi ini dibuat. Jalankan sendiri di proyekmu. Kalau hasilnya berbeda, catat di jurnal dan
percayai yang terjadi di proyekmu beserta dokumentasi versi yang kamu pakai.

| No | Topik | Praktikum pasangannya |
|---|---|---|
| 1 | [PHP modern untuk yang sudah belajar JavaScript](01-php-dasar/01-php-modern/teori.md) | `01-php-dasar` soal 01–03 |
| 2 | [Mengenal Laravel: folder, perjalanan request, `.env`](02-setup-laravel/01-mengenal-laravel/teori.md) | `02-setup-laravel` soal 01–03 |
| 3 | [Route, controller, dan middleware](03-routing-controller/01-route-controller-dan-middleware/teori.md) | `03-routing-controller` soal 01–03 |
| 4 | [Blade: menampilkan data dengan aman](04-blade-template/01-blade-dan-escape/teori.md) | `04-blade-template` soal 01–03 |
| 5 | [Migration, foreign key, dan query builder](05-database-migration/01-migration-dan-query-builder/teori.md) | `05-database-migration` soal 01–03 |
| 6 | [Eloquent: mass assignment, relasi, N+1](06-eloquent-orm/01-model-relasi-dan-n-plus-1/teori.md) | `06-eloquent-orm` soal 01–03 |
| 7 | [Validasi di server dengan Form Request](07-form-validasi/01-validasi-di-server/teori.md) | `07-form-validasi` soal 01–03 |
| 8 | [Login dan otorisasi](08-autentikasi/01-login-dan-otorisasi/teori.md) | `08-autentikasi` soal 01–03 |
| 9 | [REST API: resource, error, token, rate limit](09-rest-api/01-api-dengan-laravel/teori.md) | `09-rest-api` soal 01–03 |
| 10 | [Laravel di production](10-deploy-hosting/01-laravel-di-production/teori.md) | `10-deploy-hosting` soal 01–03 |

Konsep yang sama di jalur Node (HTTP, SQL, hash password, keamanan) ada di
[teori backend Node](../../level-2-backend-nodejs/materi-teori/00-mulai-di-sini.md). Membaca
keduanya berdampingan membantu memisahkan konsep umum dari cara khas Laravel.

File `README.md` di setiap folder topik, dan [02-performance-security.md](02-performance-security.md),
adalah referensi lengkap.
