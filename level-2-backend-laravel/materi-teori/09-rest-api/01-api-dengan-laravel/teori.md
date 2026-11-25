# REST API dengan Laravel: Resource, Error, Token, dan Rate Limit

> Waktu baca: 25 menit. Prasyarat: [login dan otorisasi](../../08-autentikasi/01-login-dan-otorisasi/teori.md),
> [validasi](../../07-form-validasi/01-validasi-di-server/teori.md), dan
> [kontrak API](../../../../level-4-fullstack-integrasi/materi-teori/01-rest-api-design/01-kontrak-api-dan-format-response/teori.md)
> (boleh dibaca berdampingan).

## Kenapa ini penting

Sampai topik sebelumnya, Laravel menghasilkan HTML lewat Blade. Untuk frontend Vue atau React,
aplikasi mobile, atau sistem lain, Laravel harus menjawab dengan **JSON**. Bentuk JSON itu adalah
kontrak dengan pemakainya: harus konsisten, tidak membocorkan data, dan punya error yang jelas.

## Analogi: loket layanan

Halaman web seperti pelayanan tatap muka, dengan petugas yang mengantar pengunjung ke ruangan.
API seperti loket dengan formulir standar: pemohon mengisi formulir dengan format tertentu, dan
loket selalu menjawab dengan formulir balasan yang formatnya juga tetap. Pemohon tidak perlu masuk
gedung.

## 1. Menyiapkan route API

```bash
php artisan install:api
```

Perintah ini membuat `routes/api.php` dan memasang **Sanctum** (untuk token). Semua route di file
itu otomatis berawalan `/api` dan tidak memakai session maupun CSRF.

```php
// routes/api.php
use App\Http\Controllers\Api\BookController;

Route::apiResource('books', BookController::class);
```

`apiResource` membuat lima route (`index`, `store`, `show`, `update`, `destroy`), tanpa `create` dan
`edit` karena API tidak butuh halaman form.

## 2. Controller API

```php
namespace App\Http\Controllers\Api;

class BookController extends Controller
{
    public function index(Request $request)
    {
        $perPage = min(max($request->integer('per_page', 10), 1), 50); // 1–50

        $books = Book::query()
            ->when($request->filled('q'), fn ($q) => $q->where('title', 'like', '%' . $request->string('q') . '%'))
            ->orderBy('title')
            ->paginate($perPage);

        return BookResource::collection($books);
    }

    public function store(StoreBookRequest $request)
    {
        $book = Book::create($request->validated());
        return (new BookResource($book))->response()->setStatusCode(201);
    }

    public function show(Book $book)
    {
        return new BookResource($book->load('category'));
    }

    public function destroy(Book $book)
    {
        Gate::authorize('delete', $book);
        $book->delete();
        return response()->noContent(); // 204
    }
}
```

Polanya sama dengan controller web: Form Request untuk validasi, policy untuk otorisasi, route
model binding untuk 404. Yang berbeda hanya jawabannya.

## 3. API Resource: kamu yang menentukan isi JSON

Mengembalikan model langsung (`return $book;`) memang menghasilkan JSON, tapi **semua kolom** ikut,
termasuk yang tidak seharusnya terlihat. Dan setiap kolom baru di database otomatis ikut keluar.

```bash
php artisan make:resource BookResource
```

```php
class BookResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'judul' => $this->title,
            'harga' => $this->price,
            'tersedia' => $this->stock > 0,
            'kategori' => new CategoryResource($this->whenLoaded('category')),
        ];
    }
}
```

- Hanya kolom yang ditulis yang keluar. Kolom internal (misalnya `cost_price` atau catatan petugas)
  tetap aman walaupun ada di tabel.
- Nama di JSON boleh berbeda dari nama kolom. Kalau kolom database diganti nama, kontrak API tetap
  sama.
- `whenLoaded('category')` hanya menyertakan kategori kalau sudah di-eager-load. Resource tidak
  diam-diam memicu query (dan N+1).

Untuk koleksi yang dipaginasi, Laravel otomatis membungkusnya:

```json
{
  "data": [ { "id": 1, "judul": "Laskar Pelangi", "harga": 85000, "tersedia": true } ],
  "links": { "first": "...?page=1", "last": "...?page=3", "prev": null, "next": "...?page=2" },
  "meta": { "current_page": 1, "last_page": 3, "per_page": 10, "total": 23, ... }
}
```

## 4. Error dalam JSON

Kalau request meminta JSON (header `Accept: application/json`), Laravel menjawab error dalam JSON:

| Keadaan | Status | Isi |
|---|---|---|
| Validasi gagal | 422 | `{ "message": "...", "errors": { "judul": ["..."] } }` |
| Model tidak ditemukan (route model binding, `findOrFail`) | 404 | `{ "message": "..." }` |
| Belum login (`auth:sanctum`) | 401 | `{ "message": "Unauthenticated." }` |
| Policy menolak | 403 | `{ "message": "..." }` |
| Terlalu banyak request | 429 | `{ "message": "Too Many Attempts." }` |

Pastikan klien mengirim `Accept: application/json`. Tanpa header itu, beberapa error bisa dijawab
seperti untuk browser (misalnya redirect ke halaman login), yang membingungkan frontend.

Jangan pernah mengirim pesan error database atau stack trace ke klien. Dengan `APP_DEBUG=false`,
error 500 hanya berisi pesan umum.

## 5. Autentikasi API dengan Sanctum

API tidak memakai form login dan session. Sanctum menyediakan dua cara:

### Token (untuk aplikasi mobile atau klien lain)

```php
// User model
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;
}

// login API
Route::post('/login', function (Request $request) {
    $data = $request->validate(['email' => ['required', 'email'], 'password' => ['required']]);
    $user = User::where('email', $data['email'])->first();

    if (! $user || ! Hash::check($data['password'], $user->password)) {
        return response()->json(['message' => 'Email atau password salah.'], 401);
    }

    return ['token' => $user->createToken('aplikasi-mobile')->plainTextToken];
});

// route terlindungi
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', fn (Request $request) => new UserResource($request->user()));
    Route::post('/logout', function (Request $request) {
        $request->user()->currentAccessToken()->delete(); // cabut token yang sedang dipakai
        return response()->noContent();
    });
});
```

Klien mengirim token di header `Authorization: Bearer <token>`. Di database, token disimpan dalam
bentuk hash (SHA-256), sehingga nilai aslinya hanya terlihat sekali saat dibuat. Berbeda dengan JWT,
token Sanctum bisa **dicabut** kapan saja dengan menghapusnya.

### Cookie session (untuk SPA di domain yang sama)

Untuk frontend Vue atau React milikmu sendiri di domain yang sama, Sanctum bisa memakai session
berbasis cookie biasa, lengkap dengan perlindungan CSRF, sehingga token tidak perlu disimpan di
JavaScript. Detail cookie dan CORS ada di
[Level 4: CORS dan cookie](../../../../level-4-fullstack-integrasi/materi-teori/02-cors-cookies/01-cors-dan-cookie/teori.md).

## 6. Rate limiting

```php
// AppServiceProvider::boot()
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Support\Facades\RateLimiter;

RateLimiter::for('api', function (Request $request) {
    return Limit::perMinute(60)->by($request->user()?->id ?: $request->ip());
});

RateLimiter::for('login', function (Request $request) {
    return Limit::perMinute(5)->by($request->ip());
});
```

```php
Route::post('/login', ...)->middleware('throttle:login');
Route::middleware(['auth:sanctum', 'throttle:api'])->group(...);
```

Melebihi batas → **429**. Pengguna yang login dibatasi per id, tamu per alamat IP.

## Kesalahan umum

- `return $user;` atau `return Book::all();` langsung, sehingga kolom sensitif ikut keluar.
- Tidak memaksa batas `per_page`, sehingga `?per_page=100000` bisa membebani server.
- Lupa header `Accept: application/json` saat menguji, lalu bingung mendapat redirect atau HTML.
- Menyimpan token di `localStorage` tanpa memahami risikonya.
- Tidak mencabut token saat logout.
- Tidak membatasi endpoint login.

## Ringkasan

- `install:api` menyiapkan `routes/api.php` dan Sanctum. `apiResource` membuat lima route CRUD.
- API Resource menentukan isi JSON secara eksplisit: tidak bocor, stabil, dan tidak memicu N+1.
- Laravel menjawab error dalam JSON (422, 404, 401, 403, 429) kalau klien meminta JSON.
- Sanctum: token untuk klien lain (bisa dicabut), cookie session untuk SPA di domain yang sama.
- `throttle` membatasi request per pengguna atau per IP.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [09-rest-api](../../../materi-praktikum/09-rest-api/TUGAS.md) soal 01–03.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [Laravel di production](../../10-deploy-hosting/01-laravel-di-production/teori.md).
