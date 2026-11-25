# Route, Controller, dan Middleware

> Waktu baca: 25 menit. Prasyarat: [mengenal Laravel](../../02-setup-laravel/01-mengenal-laravel/teori.md)
> dan [HTTP dan REST](../../../../level-2-backend-nodejs/materi-teori/02-express-rest-api/01-http-dan-rest/teori.md).

## Kenapa ini penting

Route, controller, dan middleware adalah jalur yang dilewati **setiap** request. Kalau ketiganya
rapi, menambah fitur baru tinggal mengikuti pola yang sama. Kalau berantakan, logika yang sama
tertulis di banyak tempat dan mudah terlewat, termasuk pemeriksaan keamanan.

## Analogi: gedung kantor

- **Route** adalah papan petunjuk di lobi: "Urusan peminjaman, lantai 2 ruang B."
- **Controller** adalah petugas di ruangan itu yang benar-benar mengerjakan urusanmu.
- **Middleware** adalah pos pemeriksaan yang dilewati sebelum (dan sesudah) masuk ruangan: cek
  kartu tamu, cek jam kunjungan, catat buku tamu.

## 1. Route: URL + method → siapa yang mengerjakan

```php
// routes/web.php
use App\Http\Controllers\BookController;
use Illuminate\Support\Facades\Route;

Route::get('/books', [BookController::class, 'index'])->name('books.index');
Route::get('/books/{book}', [BookController::class, 'show'])->name('books.show');
Route::post('/books', [BookController::class, 'store'])->name('books.store');
```

- `Route::get`, `post`, `put`, `patch`, `delete` sesuai method HTTP.
- `{book}` adalah **parameter**, seperti `:id` di Express.
- `->name()` memberi nama. Di kode lain cukup tulis `route('books.show', $book)`, sehingga kalau URL
  diganti, tautan di seluruh aplikasi ikut berubah.

Periksa hasilnya dengan `php artisan route:list`.

### Route model binding

```php
// BookController
public function show(Book $book)
{
    return view('books.show', ['book' => $book]);
}
```

Karena nama parameter route (`{book}`) sama dengan nama variabel bertipe model (`Book $book`),
Laravel otomatis mencari buku dengan id tersebut. Kalau tidak ada, Laravel langsung menjawab
**404** tanpa kamu menulis `if`. Nama keduanya **harus sama**; `{id}` dengan `Book $book` tidak
akan terhubung.

### Batasan parameter

```php
Route::get('/members/{nim}', [MemberController::class, 'show'])->whereNumber('nim');
```

`/members/abc` langsung 404, tidak sampai ke controller.

### Resource controller

Tujuh route CRUD standar bisa dibuat sekaligus:

```php
Route::resource('books', BookController::class);
```

| Method | URL | Method controller | Nama route |
|---|---|---|---|
| GET | `/books` | `index` | `books.index` |
| GET | `/books/create` | `create` | `books.create` |
| POST | `/books` | `store` | `books.store` |
| GET | `/books/{book}` | `show` | `books.show` |
| GET | `/books/{book}/edit` | `edit` | `books.edit` |
| PUT/PATCH | `/books/{book}` | `update` | `books.update` |
| DELETE | `/books/{book}` | `destroy` | `books.destroy` |

`php artisan make:controller BookController --resource --model=Book` membuat kerangka ketujuh
method itu.

### Grup route

Route yang punya awalan, nama, atau middleware yang sama dikelompokkan:

```php
Route::prefix('admin')->name('admin.')->middleware('auth')->group(function () {
    Route::get('/loans', [LoanController::class, 'index'])->name('loans.index');
    // URL: /admin/loans, nama: admin.loans.index, wajib login
});
```

Satu baris `middleware('auth')` melindungi semua route di dalamnya. Lebih sulit terlupa daripada
memeriksa login di setiap controller.

## 2. Controller: tipis dan jelas

```php
public function index(Request $request)
{
    $cari = $request->string('q')->trim();
    $books = Book::query()
        ->when($cari->isNotEmpty(), fn ($q) => $q->where('title', 'like', "%{$cari}%"))
        ->orderBy('title')
        ->paginate(10);

    return view('books.index', ['books' => $books, 'cari' => $cari]);
}
```

Cara membaca input:

| Kode | Arti |
|---|---|
| `$request->input('title')` | dari body atau query string |
| `$request->query('page', 1)` | hanya dari query string, dengan nilai default |
| `$request->integer('page')` | dibaca sebagai bilangan bulat |
| `$request->string('q')->trim()` | dibaca sebagai teks, spasi di tepi dibuang |

Cara mengirim jawaban:

```php
return view('books.index', [...]);                       // HTML
return response()->json(['data' => $book], 201);         // JSON
return redirect()->route('books.index')->with('status', 'Buku disimpan'); // pindah halaman
abort(404);                                              // hentikan dengan status tertentu
```

Controller sebaiknya **tipis**: terima request, panggil validasi dan logika, kembalikan jawaban.
Kalau method controller sudah puluhan baris berisi perhitungan, pindahkan perhitungan itu ke class
terpisah (misalnya `app/Services/HitungDenda.php`).

## 3. Middleware: pemeriksaan sebelum dan sesudah

```php
// app/Http/Middleware/CekModePerawatan.php
namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CekModePerawatan
{
    public function handle(Request $request, Closure $next): Response
    {
        // SEBELUM controller
        if (config('perpus.mode_perawatan')) {
            return response()->json(['message' => 'Sistem sedang perawatan'], 503);
        }

        $mulai = microtime(true);
        $response = $next($request); // lanjut ke middleware berikutnya / controller

        // SESUDAH controller
        $response->headers->set('X-Waktu-Proses', round((microtime(true) - $mulai) * 1000) . 'ms');
        return $response;
    }
}
```

- Mengembalikan response **tanpa** memanggil `$next` berarti request berhenti di sini. Controller
  tidak pernah dijalankan.
- Kode setelah `$next($request)` berjalan setelah controller selesai.

Daftarkan alias di `bootstrap/app.php`:

```php
->withMiddleware(function (Middleware $middleware): void {
    $middleware->alias([
        'perawatan' => \App\Http\Middleware\CekModePerawatan::class,
    ]);
})
```

Lalu pasang di route atau grup: `->middleware('perawatan')`.

Laravel sudah menyediakan banyak middleware, misalnya `auth` (wajib login), `guest` (hanya untuk
yang belum login), dan `throttle` (batasi jumlah request). Grup `web` otomatis memasang session dan
perlindungan CSRF.

## Kesalahan umum

- Nama parameter route tidak sama dengan nama variabel, sehingga route model binding tidak bekerja.
- Menulis URL langsung (`'/books/' . $id`) di banyak tempat, bukan `route()`.
- Lupa `return $next($request);` di middleware, sehingga request tidak pernah sampai ke controller.
- Memeriksa login di setiap controller satu per satu, lalu ada yang terlewat.
- Route `/books/{book}` didaftarkan **sebelum** `/books/create`, sehingga kata `create` dianggap id.
  (`Route::resource` sudah mengurutkannya dengan benar.)

## Ringkasan

- Route memetakan method + URL ke controller. Beri nama dan pakai `route()`.
- Route model binding mencari model otomatis dan menjawab 404 kalau tidak ada.
- `Route::resource` membuat tujuh route CRUD sekaligus. Grup menyatukan awalan, nama, dan middleware.
- Controller tipis: baca input, panggil logika, kembalikan view, JSON, atau redirect.
- Middleware bisa menghentikan request sebelum controller, atau mengubah response sesudahnya.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [03-routing-controller](../../../materi-praktikum/03-routing-controller/TUGAS.md) soal 01–03.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [Blade dan escape](../../04-blade-template/01-blade-dan-escape/teori.md).
