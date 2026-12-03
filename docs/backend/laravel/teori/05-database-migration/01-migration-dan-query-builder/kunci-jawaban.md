# Kunci Jawaban: Migration dan Query Builder

Kode mengikuti dokumentasi Laravel 13 (Migrations, Query Builder, Database Transactions).
Jalankan `php artisan migrate` dan `php artisan tinker` di proyekmu untuk mencobanya.

---

## Soal 1

```php
public function up(): void
{
    Schema::create('members', function (Blueprint $table) {
        $table->id();
        $table->string('name');
        $table->string('nim', 12)->unique();
        $table->string('email')->unique();
        $table->unsignedInteger('max_loans')->default(3);
        $table->timestamps();
    });
}

public function down(): void
{
    Schema::dropIfExists('members');
}
```

## Soal 2

a. `unsignedInteger` (atau `unsignedBigInteger`). Rupiah tidak butuh desimal, dan `float` bisa
   tidak tepat untuk uang.
b. `text()->nullable()`. `string` terbatas 255 karakter.
c. `date('returned_at')->nullable()`. Kosong berarti belum kembali.
d. `string('status')` dengan enum PHP di model (misalnya `StatusPinjam`). Pilihannya terbatas dan
   terkontrol di kode, dan mudah ditambah tanpa mengubah tipe kolom.

## Soal 3

Laravel mencatat bahwa migration itu **sudah** dijalankan (di tabel `migrations`). `migrate` tidak
menjalankannya lagi, sehingga kolom `phone` tidak pernah dibuat di laptop temanmu dan di server.
Struktur database antartempat menjadi berbeda tanpa ada yang sadar.

Yang benar: buat migration baru `add_phone_to_members_table` dengan `Schema::table(...)` di `up()`
dan `dropColumn('phone')` di `down()`.

## Soal 4

```php
$table->foreignId('member_id')->constrained()->cascadeOnDelete();
$table->foreignId('book_id')->constrained()->restrictOnDelete();
```

## Soal 5

- **a. Aman.** `where()` memakai parameter binding.
- **b. Berbahaya.** Input ditempel ke SQL. Isian `' OR '1'='1` membuat kondisi selalu benar, dan
  isian lain bisa membaca atau merusak data. Perbaikan:
  `DB::select('select * from books where isbn = ?', [$request->input('isbn')]);`
- **c. Aman.** Memakai `?` dan nilai dikirim terpisah.
- **d. Berbahaya.** Nama kolom tidak bisa dijadikan parameter, sehingga input ikut menjadi bagian
  SQL. Perbaikan dengan daftar putih:

```php
$urut = in_array($request->input('urut'), ['title', 'price', 'created_at'], true)
    ? $request->input('urut')
    : 'id';
DB::table('books')->orderBy($urut)->get();
```

## Soal 6

Ketiganya adalah satu peristiwa ("buku dikembalikan"), jadi harus berhasil semua atau batal semua.
Tanpa transaction, kalau pembuatan catatan denda gagal, `returned_at` sudah terisi dan stok sudah
bertambah, tapi dendanya tidak tercatat. Anggota lolos dari denda, dan data menjadi tidak
konsisten. Dengan `DB::transaction`, exception di langkah ketiga membatalkan dua langkah sebelumnya.

## Soal 7

Perintah itu **menghapus semua tabel**, menjalankan semua migration dari awal, lalu mengisi data
contoh dari seeder. Boleh di laptop atau database test. **Tidak boleh** di production atau database
mana pun yang berisi data sungguhan, karena semua datanya hilang.
