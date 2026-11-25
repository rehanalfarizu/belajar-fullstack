# Soal Teori: Mengenal Laravel

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Di mana kamu menulisnya?

Sebutkan folder atau file untuk setiap pekerjaan:

a. Menambah URL `/anggota` untuk halaman web.
b. Membuat class yang mewakili tabel `members`.
c. Membuat tampilan HTML daftar anggota.
d. Menambah kolom `phone` ke tabel `members`.
e. Mendaftarkan alias middleware baru.
f. Menyimpan password database di laptopmu.

## Soal 2: Urutkan perjalanan request

Urutkan: controller, `public/index.php`, response ke browser, middleware, `routes/web.php`,
model/database, view Blade.

## Soal 3: env() di controller

```php
// app/Http/Controllers/LoanController.php
$maksPinjam = env('PERPUS_MAKS_PINJAM', 3);
```

Di laptop berjalan normal dengan nilai 5 dari `.env`. Di server, setelah `php artisan config:cache`,
nilainya selalu 3. Jelaskan kenapa, dan perbaiki.

## Soal 4: APP_KEY

Rekan satu tim mengganti `APP_KEY` di server production "supaya lebih aman". Apa yang langsung
dirasakan pengguna yang sedang login?

## Soal 5: APP_DEBUG

Kenapa `APP_DEBUG=true` berbahaya di production? Apa yang bisa dilihat penyerang?

## Soal 6: Commit atau tidak?

Mana yang di-commit ke Git: `.env`, `.env.example`, `composer.json`, `composer.lock`, `vendor/`?

## Soal 7: Tutorial lama

Kamu mengikuti tutorial yang menyuruh mengubah `app/Http/Kernel.php`, tapi file itu tidak ada di
proyekmu. Apa yang terjadi, dan di mana pengaturan itu sekarang?
