# Kunci Jawaban: REST API dengan Laravel

Bentuk API Resource, pembungkus paginasi, dan perilaku Sanctum dicocokkan dengan dokumentasi
Laravel 13 (Eloquent API Resources dan Sanctum). Uji endpoint-mu sendiri dengan Postman atau
`php artisan test`.

---

## Soal 1

| Method | URL | Method controller |
|---|---|---|
| GET | `/api/members` | `index` |
| POST | `/api/members` | `store` |
| GET | `/api/members/{member}` | `show` |
| PUT/PATCH | `/api/members/{member}` | `update` |
| DELETE | `/api/members/{member}` | `destroy` |

`create` dan `edit` di web hanya menampilkan halaman form. Di API, klien membuat form-nya sendiri,
jadi route itu tidak dibutuhkan.

## Soal 2

Model mengeluarkan semua kolom yang tidak disembunyikan. Kalau `$hidden` tidak diatur dengan benar,
hash password, `remember_token`, nomor telepon, dan status admin bisa terkirim ke siapa pun. Kolom
baru (misalnya `nik`) juga otomatis ikut keluar tanpa ada yang sadar.

```php
class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'nama' => $this->name,
            'bergabung_sejak' => $this->created_at?->toDateString(),
        ];
    }
}

public function show(User $user)
{
    return new UserResource($user);
}
```

## Soal 3

`$this->book` memicu query untuk setiap peminjaman yang belum memuat bukunya, sehingga daftar 50
peminjaman bisa menjadi 51 query (N+1). `whenLoaded('book')` hanya menyertakan buku kalau
controller sudah memuatnya dengan `Loan::with('book')`, dan menghapus key `buku` kalau belum.
Resource tidak pernah diam-diam menambah query.

## Soal 4

a. 422 · b. 404 · c. 401 · d. 403 · e. 429 · f. 204

## Soal 5

a. `Authorization: Bearer <token>`.
b. Sanctum menyimpan token dalam bentuk hash SHA-256. Database tidak menyimpan nilai aslinya, jadi
   kalau database bocor, token tidak bisa langsung dipakai. Nilai asli (`plainTextToken`) hanya
   ada saat dibuat dan harus langsung diberikan ke klien.
c. `$request->user()->currentAccessToken()->delete();`
d. Token Sanctum bisa dicabut kapan saja dengan menghapusnya dari database. JWT tanpa daftar
   pencabutan tetap berlaku sampai kedaluwarsa, walaupun pengguna sudah logout atau tokennya
   dicuri.

## Soal 6

Header `Accept: application/json`. Tanpa header itu, Laravel memperlakukan request seperti dari
browser, sehingga middleware `auth` mencoba mengarahkan ke halaman login. Dengan header itu, Laravel
menjawab 401 `{"message": "Unauthenticated."}`.

## Soal 7

Siapa pun bisa memanggil API langsung tanpa melewati frontend, misalnya `?per_page=1000000`. Tanpa
batas, server membaca dan mengirim seluruh tabel dalam satu request, yang bisa membuat server dan
database kewalahan. Validasi dan batas di backend berlaku untuk semua klien, tidak hanya frontend
milikmu.
