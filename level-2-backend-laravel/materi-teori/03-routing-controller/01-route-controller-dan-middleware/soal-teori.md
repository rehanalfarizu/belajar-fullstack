# Soal Teori: Route, Controller, dan Middleware

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Tulis route-nya

Untuk fitur anggota perpustakaan (`MemberController`), tulis route untuk:

a. Daftar anggota, nama `members.index`.
b. Detail satu anggota dengan route model binding.
c. Menyimpan anggota baru.
d. Menghapus anggota.

Lalu tulis satu baris yang membuat ketujuh route CRUD sekaligus.

## Soal 2: Binding tidak bekerja

```php
Route::get('/members/{id}', [MemberController::class, 'show']);

public function show(Member $member) { return $member->name; }
```

Hasilnya selalu kosong, padahal anggota dengan id 3 ada. Kenapa? Perbaiki.

## Soal 3: 404 otomatis

Dengan route model binding yang benar, apa yang terjadi saat membuka `/members/9999` dan anggota
itu tidak ada? Apa keuntungannya dibanding `Member::find($id)`?

## Soal 4: Grup

Semua route di bawah `/petugas` harus wajib login, bernama awalan `petugas.`, dan URL-nya diawali
`/petugas`. Tulis grupnya dengan dua route contoh: daftar peminjaman dan form pengembalian.

## Soal 5: Baca middleware ini

```php
public function handle(Request $request, Closure $next): Response
{
    if (! $request->user()?->is_active) {
        return redirect()->route('akun.nonaktif');
    }
    $response = $next($request);
    $response->headers->set('Cache-Control', 'no-store');
    return $response;
}
```

a. Kapan controller tidak dijalankan?
b. Baris mana yang berjalan setelah controller?
c. Apa akibatnya kalau baris `return $response;` dihapus?

## Soal 6: Urutan route

```php
Route::get('/books/{book}', [BookController::class, 'show']);
Route::get('/books/create', [BookController::class, 'create']);
```

Membuka `/books/create` menghasilkan 404. Kenapa?

## Soal 7: Controller gemuk

Method `store` di `LoanController` berisi 80 baris: validasi, cek stok, hitung tanggal kembali,
hitung denda lama, simpan, kirim email. Apa saranmu?
