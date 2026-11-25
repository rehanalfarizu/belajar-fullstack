# Kunci Jawaban: Mengenal Laravel

Perilaku `config:cache`, `env()`, dan `APP_DEBUG` di bawah dicocokkan dengan dokumentasi
Laravel 13 (bagian Configuration). Jalankan contoh-contohnya di proyek Laravel-mu untuk
membuktikannya sendiri.

---

## Soal 1

a. `routes/web.php`
b. `app/Models/Member.php` (dibuat dengan `php artisan make:model Member`)
c. `resources/views/members/index.blade.php`
d. Migration **baru** di `database/migrations/` (jangan mengubah migration lama yang sudah
   dijalankan di tempat lain)
e. `bootstrap/app.php`
f. `.env`

## Soal 2

`public/index.php` → middleware → `routes/web.php` → controller → model/database → view Blade →
response ke browser (melewati middleware lagi).

## Soal 3

Setelah `config:cache`, Laravel tidak membaca file `.env` lagi. `env()` hanya bisa membaca variabel
lingkungan sistem, dan `PERPUS_MAKS_PINJAM` tidak ada di sana, sehingga nilai default 3 yang
dipakai.

Perbaikan:

```php
// config/perpus.php
return [
    'maks_pinjam' => (int) env('PERPUS_MAKS_PINJAM', 3),
];

// di controller
$maksPinjam = config('perpus.maks_pinjam');
```

Nilai dari `.env` ikut tersimpan di cache konfigurasi, jadi `config()` tetap mendapat 5.

## Soal 4

Cookie session ditandatangani dan dienkripsi dengan `APP_KEY`. Dengan kunci baru, cookie lama tidak
bisa dibaca, sehingga semua pengguna yang sedang login **langsung dianggap logout** dan harus login
ulang. Data lain yang dienkripsi dengan kunci lama juga tidak bisa dibuka.

## Soal 5

Halaman error lengkap menampilkan stack trace, potongan kode, query, dan bisa menampilkan nilai
konfigurasi sensitif. Dokumentasi Laravel menyebut risiko "exposing sensitive configuration values"
kepada pengguna. Penyerang bisa mengetahui struktur aplikasi, path file, dan kadang password atau
kunci.

## Soal 6

Di-commit: `.env.example`, `composer.json`, `composer.lock`.
Tidak di-commit: `.env` (rahasia) dan `vendor/` (bisa dibuat ulang dengan `composer install`).

## Soal 7

Tutorialnya untuk Laravel 10 atau sebelumnya. Sejak Laravel 11, `Kernel.php` dihapus, dan
pengaturan middleware (termasuk alias dan grup) dilakukan di `bootstrap/app.php` lewat
`->withMiddleware(...)`. Cari tutorial atau dokumentasi untuk versi yang kamu pakai.
