# Kunci Jawaban: Route, Controller, dan Middleware

Kode mengikuti dokumentasi Laravel 13 (Routing, Controllers, Middleware). Jalankan
`php artisan route:list` dan test di proyekmu untuk membuktikannya.

---

## Soal 1

```php
use App\Http\Controllers\MemberController;

Route::get('/members', [MemberController::class, 'index'])->name('members.index');
Route::get('/members/{member}', [MemberController::class, 'show'])->name('members.show');
Route::post('/members', [MemberController::class, 'store'])->name('members.store');
Route::delete('/members/{member}', [MemberController::class, 'destroy'])->name('members.destroy');

// ketujuh route sekaligus
Route::resource('members', MemberController::class);
```

## Soal 2

Nama parameter route (`{id}`) berbeda dengan nama variabel (`$member`). Laravel tidak
menghubungkannya, sehingga `$member` berisi model kosong yang baru dibuat, bukan anggota dari
database. Samakan namanya:

```php
Route::get('/members/{member}', [MemberController::class, 'show']);
```

## Soal 3

Laravel langsung menjawab **404 Not Found** tanpa menjalankan controller. Dengan `Member::find($id)`,
hasilnya `null` kalau tidak ada, dan kamu harus ingat menulis `if (! $member) abort(404);`. Kalau
lupa, kode berikutnya error (`$member->name` pada `null`) dan pengguna mendapat 500, bukan 404.

## Soal 4

```php
Route::prefix('petugas')->name('petugas.')->middleware('auth')->group(function () {
    Route::get('/loans', [LoanController::class, 'index'])->name('loans.index');
    Route::get('/returns/create', [ReturnController::class, 'create'])->name('returns.create');
});
// URL: /petugas/loans (petugas.loans.index), /petugas/returns/create (petugas.returns.create)
```

## Soal 5

a. Saat user belum login (`$request->user()` bernilai `null`) atau `is_active` bernilai salah.
   Middleware mengembalikan redirect tanpa memanggil `$next`.
b. `$response->headers->set('Cache-Control', 'no-store');`
c. Method `handle` dideklarasikan mengembalikan `Response`. Tanpa `return`, PHP melempar
   `TypeError` (nilai kembali tidak sesuai tipe), sehingga pengguna mendapat error 500, padahal
   controller sudah selesai bekerja.

## Soal 6

Route dicocokkan berurutan dari atas. `/books/create` cocok dengan pola `/books/{book}`, sehingga
`create` dianggap id buku. Route model binding mencari buku dengan id `create`, tidak menemukannya,
lalu menjawab 404. Daftarkan `/books/create` lebih dulu, atau pakai `Route::resource` yang sudah
mengurutkannya dengan benar.

## Soal 7

Controller sebaiknya tipis. Contoh pembagian:

- Validasi → Form Request (`StoreLoanRequest`).
- Cek stok, hitung tanggal kembali, hitung denda → class service (misalnya
  `app/Services/PeminjamanService.php`) yang bisa dites tanpa HTTP.
- Kirim email → dikerjakan di latar belakang (queue), supaya pengguna tidak menunggu.
- Controller hanya memanggil ketiganya dan mengembalikan response.
