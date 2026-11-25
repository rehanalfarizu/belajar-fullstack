# Soal Teori: Eloquent

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Konvensi

Model `Category` secara bawaan memakai tabel apa? Primary key apa? Kolom waktu apa yang diisi
otomatis?

## Soal 2: Celah pendaftaran

```php
// Member: protected $fillable = ['name', 'email', 'nim', 'max_loans', 'is_admin'];
public function store(Request $request)
{
    Member::create($request->all());
    return redirect()->route('members.index');
}
```

a. Tulis request yang bisa dikirim penyerang untuk menjadi admin.
b. Perbaiki model dan controller-nya (dua lapis pertahanan).

## Soal 3: Kenapa tidak tersimpan?

Kamu menambah kolom `phone` di migration dan di form, tapi setelah `Member::create($data)` kolom
`phone` selalu kosong, tanpa error. Apa penyebab yang paling mungkin? Pengaturan apa yang membuat
masalah seperti ini langsung ketahuan saat pengembangan?

## Soal 4: Relasi

Tulis relasi untuk: satu buku punya banyak ulasan (`Review`), dan setiap ulasan milik satu buku dan
satu anggota. Lalu tulis kode untuk mengambil jumlah ulasan bintang 5 dari sebuah buku.

## Soal 5: Hitung query-nya

```php
$books = Book::take(30)->get();
// di Blade:
@foreach ($books as $book)
    {{ $book->title }} — {{ $book->reviews->count() }} ulasan
@endforeach
```

Berapa query yang dijalankan? Perbaiki dengan dua cara: `with()` dan `withCount()`. Mana yang lebih
hemat, dan kenapa?

## Soal 6: `loans` atau `loans()`?

Apa beda `$member->loans` dan `$member->loans()`? Mana yang dipakai untuk menghitung peminjaman
yang belum kembali tanpa mengambil semua datanya?

## Soal 7: Scope

Tulis local scope `aktif` untuk model `Member` (kolom `is_active` bernilai true), lalu pakai untuk
mengambil anggota aktif urut nama.
