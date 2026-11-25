# Kunci Jawaban: Validasi di Server

Perilaku gagal validasi (redirect atau 422), bentuk JSON error, `authorize()` yang menghasilkan
403, dan `validated()` dicocokkan dengan dokumentasi Laravel 13 (Validation).

---

## Soal 1

Atribut HTML hanya dijalankan oleh browser yang patuh. Penyerang bisa:

- Menghapus atribut `required` lewat DevTools, lalu mengirim form kosong.
- Mengirim request langsung dengan curl, misalnya
  `curl -X POST .../members -d "name=<5000 huruf>&email=bukan-email"`, tanpa membuka form sama sekali.

Tanpa validasi di server, data rusak masuk ke database, dan bisa memicu error atau celah lain.

## Soal 2

```php
public function rules(): array
{
    return [
        'book_id' => ['required', 'integer', 'exists:books,id'],
        'rating' => ['required', 'integer', 'between:1,5'],
        'comment' => ['nullable', 'string', 'max:500'],
        'recommended' => ['required', 'boolean'],
    ];
}
```

## Soal 3

a. Status **422**. `errors` berisi `rating` (di luar 1–5) dan `recommended` (wajib, tidak dikirim).
   `member_id` tidak dibahas karena tidak ada di aturan.
b. `['book_id' => 3, 'rating' => 4, 'recommended' => true]`. `validated()` hanya berisi isian yang
   ada di aturan, sehingga `member_id` kiriman penyerang dibuang. `member_id` seharusnya diambil dari
   pengguna yang sedang login (misalnya `$request->user()->member->id`), bukan dari input.

## Soal 4

Aturan `unique:members,email` memeriksa seluruh tabel, termasuk baris milik anggota itu sendiri.
Kecualikan barisnya:

```php
'email' => ['required', 'email', Rule::unique('members', 'email')->ignore($this->route('member'))],
```

## Soal 5

Laravel langsung menjawab **403 Forbidden**. Controller **tidak** dijalankan.

## Soal 6

a. Sanitasi · b. Validasi · c. Otorisasi · d. Sanitasi · e. Validasi

## Soal 7

- Isian tidak memakai `old()`, misalnya `value="{{ old('name') }}"`, sehingga input lama tidak
  dikembalikan.
- Tidak ada `@error('name') ... @enderror` (atau tampilan `$errors`), sehingga pesan error tidak
  ditampilkan.

Penyebab lain yang mungkin: route tidak memakai grup `web`, sehingga session dan `$errors` tidak
tersedia.
