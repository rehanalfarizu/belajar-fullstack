# Eloquent: Model, Mass Assignment, Relasi, dan N+1

> Waktu baca: 25 menit. Prasyarat: [migration dan query builder](../../05-database-migration/01-migration-dan-query-builder/teori.md)
> dan [class di PHP](../../01-php-dasar/01-php-modern/teori.md).

## Kenapa ini penting

Eloquent membuat setiap baris tabel menjadi object PHP. Kodenya enak dibaca
(`$member->loans`), tapi kemudahan itu menyembunyikan dua jebakan yang sering muncul di interview
dan di code review: **mass assignment** (pengguna mengisi kolom yang tidak boleh diisinya) dan
**N+1 query** (halaman lambat karena ratusan query kecil).

## Analogi: petugas arsip

Model adalah petugas arsip untuk satu lemari (tabel). Kamu cukup bilang "ambilkan anggota nomor 5"
atau "simpan buku ini", dan petugas yang menulis formulir permintaan (SQL) ke gudang. Petugas yang
baik juga tahu kolom mana yang boleh diisi oleh tamu, dan bisa mengambil banyak berkas sekaligus
daripada bolak-balik ke gudang satu per satu.

## 1. Konvensi model

```bash
php artisan make:model Book -m   # model + migration
```

```php
// app/Models/Book.php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    protected $fillable = ['title', 'isbn', 'stock', 'price', 'synopsis'];

    protected function casts(): array
    {
        return [
            'stock' => 'integer',
            'price' => 'integer',
        ];
    }
}
```

Model `Book` otomatis memakai tabel `books`, primary key `id`, dan kolom `created_at`/`updated_at`.
Kalau nama tabelmu berbeda, kamu perlu mengaturnya.

> Laravel 13 juga menyediakan PHP attribute sebagai alternatif, misalnya
> `#[Fillable(['title', 'isbn'])]` dan `#[Table('koleksi_buku')]` dari namespace
> `Illuminate\Database\Eloquent\Attributes`. Properti `$fillable` tetap didukung dan masih sangat
> umum di proyek perusahaan. Materi ini memakai properti supaya kodenya jalan di Laravel 12 dan 13.

## 2. Ambil, buat, ubah, hapus

```php
Book::all();                                   // semua (hati-hati di tabel besar)
Book::find(5);                                 // null kalau tidak ada
Book::findOrFail(5);                           // 404 kalau tidak ada (di dalam request)
Book::where('stock', '>', 0)->orderBy('title')->paginate(10);

$book = Book::create(['title' => 'Laskar Pelangi', 'isbn' => '9789793062792', 'stock' => 3, 'price' => 85000]);
$book->update(['stock' => 2]);
$book->delete();
```

`findOrFail` melempar `ModelNotFoundException`. Kalau tidak ditangkap, Laravel otomatis menjawab
404.

## 3. Mass assignment: jangan percaya `$request->all()`

```php
// BERBAHAYA
Member::create($request->all());
```

Form pendaftaran hanya punya `name` dan `email`. Tapi siapa pun bisa menambah isian lewat DevTools
atau curl, misalnya `max_loans=999` atau `is_admin=1`. Kalau kolom itu bisa diisi massal, nilainya
ikut tersimpan.

Pertahanannya dua lapis:

1. **`$fillable`**: hanya kolom di daftar ini yang boleh diisi lewat `create()` dan `update()`.
   Kolom milik server (`is_admin`, `max_loans`, `user_id`) tidak dimasukkan.
2. **Hanya pakai data yang sudah divalidasi**: `Member::create($request->validated());` (topik
   validasi).

Menurut dokumentasi Laravel, atribut yang tidak ada di daftar fillable **dibuang diam-diam**. Di
production itu wajar, tapi di laptop bisa membingungkan ("kenapa kolomku tidak tersimpan?"). Supaya
ketahuan saat pengembangan, tambahkan di `AppServiceProvider::boot()`:

```php
use Illuminate\Database\Eloquent\Model;

Model::preventSilentlyDiscardingAttributes(! $this->app->isProduction());
```

Kolom milik server diisi secara eksplisit di kode:

```php
$loan = $member->loans()->create($request->validated()); // member_id diisi dari relasi, bukan input
```

## 4. Casts

```php
protected function casts(): array
{
    return [
        'due_at' => 'date',            // menjadi object tanggal (Carbon)
        'returned_at' => 'date',
        'status' => StatusPinjam::class, // menjadi enum PHP
        'is_active' => 'boolean',
    ];
}
```

Setelah di-cast, `$loan->due_at->isPast()` bisa langsung dipakai, dan `$loan->status` adalah enum,
bukan teks.

## 5. Relasi

```php
class Member extends Model
{
    public function loans(): HasMany
    {
        return $this->hasMany(Loan::class);      // members.id ← loans.member_id
    }
}

class Loan extends Model
{
    public function member(): BelongsTo
    {
        return $this->belongsTo(Member::class);  // loans.member_id → members.id
    }

    public function book(): BelongsTo
    {
        return $this->belongsTo(Book::class);
    }
}
```

| Kode | Hasil |
|---|---|
| `$member->loans` | koleksi peminjaman milik anggota (property, tanpa kurung) |
| `$member->loans()->where('returned_at', null)->count()` | query lanjutan (method, dengan kurung) |
| `$loan->member->name` | nama anggota peminjam |

## 6. N+1: musuh diam-diam

```php
// controller
$loans = Loan::latest()->take(50)->get();

// view
@foreach ($loans as $loan)
    {{ $loan->member->name }} meminjam {{ $loan->book->title }}
@endforeach
```

Kodenya terlihat polos, tapi jumlah query-nya: 1 (daftar peminjaman) + 50 (anggota, satu per
baris) + 50 (buku, satu per baris) = **101 query**. Setiap `$loan->member` yang belum dimuat memicu
query baru (*lazy loading*).

Perbaikan dengan **eager loading**:

```php
$loans = Loan::with(['member', 'book'])->latest()->take(50)->get();
```

Sekarang hanya **3 query**: peminjaman, semua anggota terkait (`where id in (...)`), dan semua buku
terkait.

Supaya N+1 ketahuan saat pengembangan, Laravel bisa melempar error setiap terjadi lazy loading:

```php
// AppServiceProvider::boot()
Model::preventLazyLoading(! $this->app->isProduction());
```

Alat bantu lain: Laravel Debugbar atau Telescope menampilkan jumlah query per halaman.

## 7. Local scope: kondisi yang dipakai ulang

```php
class Loan extends Model
{
    public function scopeTerlambat(Builder $query): void
    {
        $query->whereNull('returned_at')->where('due_at', '<', now());
    }
}

Loan::terlambat()->with('member')->get();
```

Kondisi "terlambat" cukup ditulis sekali. Kalau aturannya berubah, cukup ubah di satu tempat.

## Kesalahan umum

- `Model::create($request->all())`.
- Menaruh `is_admin`, `user_id`, atau kolom milik server di `$fillable`.
- Memakai `$guarded = []` (semua boleh diisi) supaya "tidak repot".
- Mengakses relasi di dalam perulangan tanpa `with()`.
- `Book::all()` pada tabel besar, lalu memfilter di PHP. Filter di query (`where`), biarkan database
  yang bekerja.
- Bingung antara `$member->loans` (hasil) dan `$member->loans()` (query).

## Ringkasan

- Model = satu tabel. Konvensi nama mengurangi konfigurasi.
- `$fillable` + data yang sudah divalidasi mencegah mass assignment. Kolom milik server diisi oleh
  kode.
- Casts mengubah kolom menjadi tanggal, enum, atau boolean.
- Relasi `hasMany`/`belongsTo` membuat kode enak dibaca.
- Akses relasi di perulangan memicu N+1. `with()` menyelesaikannya, `preventLazyLoading` membuatnya
  ketahuan.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [06-eloquent-orm](../../../../../../labs/backend/laravel/06-eloquent-orm/TUGAS.md) soal 01–03.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [validasi di server](../../07-form-validasi/01-validasi-di-server/teori.md).
