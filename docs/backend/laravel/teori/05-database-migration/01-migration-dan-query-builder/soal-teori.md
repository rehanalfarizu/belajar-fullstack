# Soal Teori: Migration dan Query Builder

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Tulis migration

Buat migration untuk tabel `members` dengan kolom: id, `name` (wajib), `nim` (unik, 12 karakter),
`email` (unik), `max_loans` (bilangan bulat tidak negatif, bawaan 3), dan timestamps. Tulis juga
`down()`.

## Soal 2: Pilih tipe

Pilih tipe kolom yang tepat dan alasannya:

a. Denda dalam rupiah.
b. Catatan petugas yang bisa sangat panjang dan boleh kosong.
c. Tanggal buku dikembalikan (kosong kalau belum kembali).
d. Status peminjaman: dipinjam, kembali, terlambat.

## Soal 3: Kolom baru

Migration `create_members_table` sudah dijalankan di laptop temanmu dan di server. Sekarang kamu
butuh kolom `phone`. Temanmu menyarankan, "Edit saja file migration-nya, lalu `migrate` lagi."
Kenapa itu salah? Apa yang seharusnya dilakukan?

## Soal 4: Hapus anggota

Tabel `loans` punya `member_id` dan `book_id`. Kebijakan perpustakaan:

- Anggota yang dihapus, riwayat peminjamannya ikut dihapus.
- Buku yang pernah dipinjam tidak boleh dihapus.

Tulis dua baris foreign key-nya.

## Soal 5: Aman atau tidak?

```php
// a
DB::table('books')->where('isbn', $request->input('isbn'))->first();
// b
DB::select("select * from books where isbn = '" . $request->input('isbn') . "'");
// c
Book::whereRaw('isbn = ?', [$request->input('isbn')])->first();
// d
DB::table('books')->orderBy($request->input('urut'))->get();
```

Untuk yang berbahaya, jelaskan serangannya dan perbaiki.

## Soal 6: Transaction

Saat buku dikembalikan: `returned_at` diisi, stok bertambah 1, dan kalau terlambat, catatan denda
dibuat. Kenapa ketiganya perlu di dalam satu transaction? Apa yang terjadi tanpa transaction kalau
pembuatan catatan denda gagal?

## Soal 7: Perintah berbahaya

Apa yang dilakukan `php artisan migrate:fresh --seed`? Di mana boleh dijalankan, dan di mana tidak?
