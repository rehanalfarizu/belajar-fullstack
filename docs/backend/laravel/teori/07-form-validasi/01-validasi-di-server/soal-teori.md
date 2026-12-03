# Soal Teori: Validasi di Server

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Frontend sudah cukup?

Form pendaftaran sudah memakai `required`, `type="email"`, dan `maxlength="100"`. Temanmu berkata
validasi di server tidak perlu lagi. Bantah dengan satu contoh serangan konkret.

## Soal 2: Tulis aturannya

Aturan untuk ulasan buku:

- `book_id`: wajib, harus ada di tabel `books`.
- `rating`: wajib, bilangan bulat 1 sampai 5.
- `comment`: boleh kosong, teks maksimal 500 karakter.
- `recommended`: wajib, boolean.

## Soal 3: Apa yang dikembalikan?

`StoreReviewRequest` memakai aturan soal 2. Request JSON dikirim dengan body
`{ "book_id": 3, "rating": 9, "member_id": 77 }`.

a. Status apa yang dikembalikan, dan isian mana yang muncul di `errors`?
b. Kalau body-nya `{ "book_id": 3, "rating": 4, "recommended": true, "member_id": 77 }`, apa isi
   `$request->validated()`? Kenapa `member_id` tidak ada, dan dari mana seharusnya `member_id`
   diambil?

## Soal 4: Email sendiri ditolak

Saat anggota mengubah profil tanpa mengganti email, muncul error "The email has already been taken."
Kenapa? Tulis aturan yang benar.

## Soal 5: authorize()

```php
public function authorize(): bool
{
    return false;
}
```

Apa yang terjadi saat request masuk? Apakah controller dijalankan?

## Soal 6: Tiga hal berbeda

Klasifikasikan sebagai validasi, sanitasi, atau otorisasi:

a. Membuang spasi di awal dan akhir nama.
b. Memastikan tanggal kembali tidak lebih dari 14 hari.
c. Memastikan hanya pemilik ulasan yang boleh mengubahnya.
d. Mengubah email menjadi huruf kecil.
e. Memastikan `book_id` ada di tabel `books`.

## Soal 7: Pesan error hilang

Setelah validasi gagal, halaman kembali ke form, tapi semua isian kosong dan tidak ada pesan error.
Sebutkan dua hal di Blade yang kemungkinan terlupa.
