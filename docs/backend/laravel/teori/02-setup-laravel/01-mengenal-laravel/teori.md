# Mengenal Laravel: Peta Folder, Perjalanan Request, dan `.env`

> Waktu baca: 20 menit. Prasyarat: [PHP modern](../../01-php-dasar/01-php-modern/teori.md).
> Materi ini mengikuti Laravel 13 (PHP 8.3 ke atas).

## Kenapa ini penting

Saat pertama membuat proyek Laravel, kamu langsung mendapat puluhan folder dan ratusan file.
Wajar kalau bingung harus mulai dari mana. Kabar baiknya, sehari-hari kamu hanya menyentuh
beberapa folder. Sisanya adalah "mesin" yang bekerja di belakang.

Topik ini memberi peta: di mana menulis apa, bagaimana satu request berjalan, dan bagaimana
konfigurasi diatur.

## Analogi: restoran dengan SOP

Laravel seperti restoran waralaba yang sudah punya SOP. Kamu tidak perlu merancang dapur dari nol:
tempat menerima tamu, alur pesanan ke dapur, dan cara mencatat semuanya sudah ditentukan. Tugasmu
adalah memasak menunya (logika aplikasimu) sesuai SOP tersebut.

## 1. Folder yang akan sering kamu buka

| Folder / file | Isinya | Contoh |
|---|---|---|
| `routes/web.php` | Daftar URL untuk halaman web | `Route::get('/buku', ...)` |
| `routes/api.php` | Daftar URL untuk API (setelah `php artisan install:api`) | `Route::get('/buku', ...)` dengan awalan `/api` |
| `app/Http/Controllers/` | Controller: menerima request, memanggil logika, mengembalikan jawaban | `BookController.php` |
| `app/Models/` | Model Eloquent, satu per tabel | `Book.php` |
| `resources/views/` | Template Blade (HTML) | `books/index.blade.php` |
| `database/migrations/` | Riwayat struktur tabel | `..._create_books_table.php` |
| `config/` | Konfigurasi yang dibaca aplikasi | `app.php`, `database.php` |
| `.env` | Nilai yang berbeda per mesin (password, kunci) | `DB_PASSWORD=...` |
| `tests/` | Test otomatis | `tests/Feature/...` |
| `bootstrap/app.php` | Pengaturan route, middleware, dan exception | Mendaftarkan alias middleware |

Yang **jangan** diubah: folder `vendor/` (library dari Composer, akan ditimpa saat
`composer install`).

> Tutorial Laravel lama (versi 10 ke bawah) sering menyebut `app/Http/Kernel.php`. File itu sudah
> tidak ada sejak Laravel 11. Pengaturan middleware sekarang ada di `bootstrap/app.php`. Selalu cek
> versi tutorial yang kamu baca.

## 2. Perjalanan satu request

```
Browser: GET /buku/5
  → public/index.php         (pintu masuk satu-satunya)
  → bootstrap/app.php        (menyiapkan aplikasi)
  → middleware               (session, CSRF, login, dll.)
  → routes/web.php           (URL ini milik siapa?)
  → BookController@show      (logikamu)
      → Book::findOrFail(5)  (model → database)
  → view('books.show')       (Blade → HTML)
  ← response kembali lewat middleware ke browser
```

Kalau ada yang salah, pertanyaan yang membantu adalah "request-nya berhenti di tahap mana?".
`php artisan route:list` menunjukkan apakah URL-nya terdaftar. Log di `storage/logs/laravel.log`
menunjukkan error di controller atau model.

Express di Level 2 Node punya alur yang sama: middleware → route → handler → response. Bedanya,
Laravel sudah menyiapkan lebih banyak bagian.

## 3. `.env` dan `config/`

`.env` menyimpan nilai yang berbeda di setiap mesin:

```
APP_NAME="Perpustakaan Kampus"
APP_ENV=local
APP_DEBUG=true
APP_KEY=base64:...
DB_CONNECTION=sqlite
```

File di `config/` membaca nilai itu dengan `env()`, lalu bagian lain aplikasi membaca konfigurasi
dengan `config()`:

```php
// config/perpus.php
return [
    'denda_per_hari' => (int) env('PERPUS_DENDA_PER_HARI', 1000),
];

// di controller atau service
$denda = config('perpus.denda_per_hari');
```

Kenapa tidak langsung `env()` di controller? Di production biasanya dijalankan
`php artisan config:cache`. Menurut dokumentasi Laravel, setelah konfigurasi di-cache, file `.env`
**tidak dibaca lagi**, sehingga `env()` di luar folder `config/` hanya bisa membaca variabel
lingkungan sistem. Akibatnya, kode yang jalan di laptop bisa mendapat nilai kosong di server.
Aturannya sederhana: **`env()` hanya di folder `config/`**.

Tiga nilai yang perlu kamu pahami sejak awal:

- **`APP_KEY`**: kunci untuk enkripsi dan tanda tangan (termasuk cookie session). Dibuat dengan
  `php artisan key:generate`. Kalau diganti, session yang sedang berjalan tidak bisa dibaca lagi,
  sehingga pengguna harus login ulang.
- **`APP_DEBUG`**: `true` di laptop supaya error terlihat lengkap. Di production **wajib `false`**,
  karena halaman error lengkap bisa membocorkan konfigurasi rahasia.
- **`APP_ENV`**: `local`, `production`, dan sebagainya.

`.env` tidak boleh di-commit. `.env.example` (tanpa nilai rahasia) di-commit supaya orang lain tahu
variabel apa yang perlu diisi.

## 4. Artisan: asisten di terminal

```bash
php artisan about              # ringkasan versi dan konfigurasi
php artisan route:list         # semua route yang terdaftar
php artisan make:controller BookController
php artisan make:model Book -m # model + migration
php artisan migrate            # jalankan migration
php artisan tinker             # mencoba kode PHP/Laravel secara interaktif
php artisan test               # jalankan test
php artisan config:clear       # hapus cache konfigurasi
```

Biasakan membaca output perintah `make:` untuk tahu file mana yang dibuat.

## 5. Test pertama

Laravel sudah menyiapkan cara menguji aplikasi tanpa membuka browser:

```php
// tests/Feature/HealthTest.php
public function test_health_check_menjawab_ok(): void
{
    $this->getJson('/health')
        ->assertOk()
        ->assertJson(['status' => 'ok']);
}
```

`php artisan test` menjalankan semua test. Test seperti ini menjadi jaring pengaman: kalau nanti
kamu mengubah sesuatu dan merusak route, test langsung memberi tahu.

## Kesalahan umum

- Memanggil `env()` di controller.
- Mengubah `.env` tapi tidak berefek karena konfigurasi masih di-cache (jalankan
  `php artisan config:clear`).
- Commit `.env` atau folder `vendor/`. Yang di-commit adalah `composer.json` dan `composer.lock`.
- Mengikuti tutorial lama dan mencari `Kernel.php`.
- `APP_DEBUG=true` di production.

## Ringkasan

- Sehari-hari kamu bekerja di `routes/`, `app/Http/Controllers/`, `app/Models/`,
  `resources/views/`, `database/migrations/`, dan `tests/`.
- Request berjalan: `public/index.php` → middleware → route → controller → model/view → response.
- `.env` dibaca oleh file di `config/` lewat `env()`. Bagian lain aplikasi memakai `config()`.
- `APP_KEY` rahasia dan penting, `APP_DEBUG` harus `false` di production.
- Artisan dan `php artisan test` adalah alat sehari-hari.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [02-setup-laravel](../../../../../../labs/backend/laravel/02-setup-laravel/TUGAS.md) soal 01–03.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [route, controller, dan middleware](../../03-routing-controller/01-route-controller-dan-middleware/teori.md).
