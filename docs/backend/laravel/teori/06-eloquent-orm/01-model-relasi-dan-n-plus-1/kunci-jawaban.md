# Kunci Jawaban: Eloquent

Perilaku mass assignment, `preventSilentlyDiscardingAttributes`, `preventLazyLoading`, dan
`findOrFail` dicocokkan dengan dokumentasi Laravel 13 (Eloquent). Hitung query sendiri dengan
Laravel Debugbar atau `DB::listen` di proyekmu.

---

## Soal 1

Tabel `categories` (jamak, huruf kecil), primary key `id`, dan kolom `created_at` serta
`updated_at`.

## Soal 2

a. Penyerang menambah isian yang tidak ada di form:

```bash
curl -X POST https://perpus.test/members \
  -d "name=Iseng&email=iseng@x.com&nim=123456789012&is_admin=1&max_loans=999" \
  -H "Cookie: ..." -d "_token=..."
```

Karena `is_admin` dan `max_loans` ada di `$fillable` dan controller memakai `$request->all()`,
keduanya tersimpan.

b. Perbaikan:

```php
// Model: hanya kolom yang memang diisi pengguna
protected $fillable = ['name', 'email', 'nim'];

// Controller: hanya data yang sudah divalidasi
public function store(StoreMemberRequest $request)
{
    Member::create($request->validated());
    return redirect()->route('members.index');
}
```

`max_loans` memakai nilai bawaan database, dan `is_admin` hanya diubah oleh kode khusus admin.

## Soal 3

`phone` belum ditambahkan ke `$fillable`. Laravel membuang atribut yang tidak fillable secara diam-
diam. Tambahkan `'phone'` ke `$fillable`. Supaya ketahuan lebih cepat, di `AppServiceProvider::boot()`:

```php
Model::preventSilentlyDiscardingAttributes(! $this->app->isProduction());
```

Dengan pengaturan itu, Laravel melempar exception saat mencoba mengisi atribut yang tidak fillable.

## Soal 4

```php
class Book extends Model
{
    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }
}

class Review extends Model
{
    public function book(): BelongsTo
    {
        return $this->belongsTo(Book::class);
    }

    public function member(): BelongsTo
    {
        return $this->belongsTo(Member::class);
    }
}

$jumlah = $book->reviews()->where('rating', 5)->count();
```

## Soal 5

1 query untuk buku + 30 query untuk ulasan (satu per buku) = **31 query**.

```php
// dengan with(): 2 query, tapi semua ulasan diambil ke memori
$books = Book::with('reviews')->take(30)->get();
// {{ $book->reviews->count() }}

// dengan withCount(): 1 query dengan subquery COUNT
$books = Book::withCount('reviews')->take(30)->get();
// {{ $book->reviews_count }}
```

`withCount()` lebih hemat karena hanya mengambil angka jumlahnya, bukan seluruh isi ulasan. Pakai
`with()` kalau isi ulasannya memang ditampilkan.

## Soal 6

- `$member->loans` (tanpa kurung): menjalankan query dan mengembalikan **koleksi** semua
  peminjaman.
- `$member->loans()` (dengan kurung): mengembalikan **query** yang masih bisa ditambah kondisi.

```php
$member->loans()->whereNull('returned_at')->count();
```

Ini menjalankan satu query `COUNT` di database, tanpa mengambil semua baris.

## Soal 7

```php
public function scopeAktif(Builder $query): void
{
    $query->where('is_active', true);
}

Member::aktif()->orderBy('name')->get();
```
