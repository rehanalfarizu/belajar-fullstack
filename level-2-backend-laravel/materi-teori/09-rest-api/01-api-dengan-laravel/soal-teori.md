# Soal Teori: REST API dengan Laravel

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Route

Apa saja route yang dibuat `Route::apiResource('members', MemberController::class);`? Kenapa
`create` dan `edit` tidak ada?

## Soal 2: Data bocor

```php
public function show(User $user)
{
    return $user;
}
```

Tabel `users` punya kolom `password`, `remember_token`, `phone`, dan `is_admin`. Apa risikonya,
termasuk saat ada kolom baru ditambahkan nanti? Tulis `UserResource` yang hanya mengeluarkan `id`,
`nama`, dan `bergabung_sejak` (dari `created_at`).

## Soal 3: whenLoaded

Kenapa `'buku' => new BookResource($this->whenLoaded('book'))` lebih baik daripada
`'buku' => new BookResource($this->book)` di `LoanResource`, saat dipakai untuk daftar 50 peminjaman?

## Soal 4: Status code

Untuk setiap keadaan, status apa yang dijawab Laravel (dengan `Accept: application/json`)?

a. `POST /api/members` dengan email yang tidak valid.
b. `GET /api/members/9999` (tidak ada).
c. `GET /api/me` tanpa token.
d. Anggota biasa memanggil `DELETE /api/books/3` dan policy menolak.
e. Login gagal ke-6 dalam satu menit, dengan `Limit::perMinute(5)`.
f. `DELETE /api/books/3` berhasil dengan `response()->noContent()`.

## Soal 5: Token Sanctum

a. Di header apa klien mengirim token?
b. Kenapa nilai token asli hanya bisa dilihat sekali?
c. Bagaimana logout di API mencabut token yang sedang dipakai?
d. Apa kelebihan token Sanctum dibanding JWT tanpa daftar pencabutan?

## Soal 6: Kenapa redirect?

Kamu menguji `GET /api/me` tanpa token di Postman, dan mendapat redirect ke halaman login (atau
error route `login`), bukan JSON 401. Apa yang kemungkinan terlupa di request?

## Soal 7: per_page

Kenapa backend harus membatasi `per_page`, walaupun frontend hanya pernah mengirim 10?
