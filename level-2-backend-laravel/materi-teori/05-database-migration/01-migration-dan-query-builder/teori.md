# Migration, Foreign Key, dan Query Builder

> Waktu baca: 25 menit. Prasyarat: [SQL dasar](../../../../level-2-backend-nodejs/materi-teori/03-database-sql-postgresql/01-sql-dasar/teori.md)
> (konsepnya sama untuk MySQL, PostgreSQL, dan SQLite) dan [mengenal Laravel](../../02-setup-laravel/01-mengenal-laravel/teori.md).

## Kenapa ini penting

Bayangkan kamu menambah kolom `phone` di database laptopmu lewat aplikasi GUI. Besoknya temanmu
menarik kodemu, dan aplikasinya error karena kolom itu tidak ada di database-nya. Di server
production pun sama. Struktur database harus **tercatat di kode**, supaya bisa dibuat ulang di mana
saja dengan satu perintah. Itulah migration.

## Analogi: riwayat renovasi rumah

Migration seperti catatan renovasi yang berurutan: "1 Maret: bangun kamar. 5 Maret: tambah jendela
di kamar." Tukang baru cukup membaca catatan itu dari awal untuk membangun rumah yang sama persis.
Catatan lama tidak dihapus atau diubah. Perubahan baru ditulis sebagai catatan baru.

## 1. Anatomi migration

```bash
php artisan make:migration create_books_table
```

```php
// database/migrations/2026_11_25_000000_create_books_table.php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('books', function (Blueprint $table) {
            $table->id();                                  // BIGINT, primary key, auto increment
            $table->string('title');                       // VARCHAR(255)
            $table->string('isbn', 13)->unique();
            $table->unsignedInteger('stock')->default(0);
            $table->unsignedInteger('price');              // rupiah, tanpa desimal
            $table->text('synopsis')->nullable();
            $table->timestamps();                          // created_at, updated_at
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('books');
    }
};
```

- `up()` menjalankan perubahan, `down()` membatalkannya.
- Nama file diawali tanggal dan jam, sehingga urutannya jelas.
- Laravel mencatat migration yang sudah dijalankan di tabel `migrations`, sehingga `migrate` hanya
  menjalankan yang baru.

### Perintah yang wajib kamu kenal

| Perintah | Arti |
|---|---|
| `php artisan migrate` | Jalankan migration yang belum dijalankan |
| `php artisan migrate:status` | Lihat mana yang sudah dan belum |
| `php artisan migrate:rollback` | Batalkan kelompok migration terakhir |
| `php artisan migrate:fresh --seed` | **Hapus semua tabel**, jalankan ulang semuanya, isi data contoh. Hanya untuk laptop |

`migrate:fresh` di database production berarti semua data hilang. Jangan pernah.

## 2. Memilih tipe kolom

| Data | Tipe | Kenapa |
|---|---|---|
| Uang rupiah | `unsignedInteger` / `unsignedBigInteger` | Angka desimal (`float`) bisa tidak tepat untuk uang |
| Jumlah stok | `unsignedInteger` | Tidak mungkin negatif |
| Email, kode unik | `string()->unique()` | Database menolak data ganda, bahkan kalau validasi terlewat |
| Status dengan pilihan terbatas | `string` + enum PHP | Mudah ditambah pilihan baru |
| Teks panjang | `text` | `string` terbatas 255 karakter secara bawaan |
| Boleh kosong | `->nullable()` | Tanpa ini, kolom wajib diisi |

Aturan di database (`unique`, `nullable`, foreign key) adalah **lapisan pertahanan terakhir**.
Validasi di aplikasi bisa terlewat, aturan di database tidak.

## 3. Foreign key: menjaga hubungan antartabel

Peminjaman selalu milik satu anggota dan satu buku:

```php
Schema::create('loans', function (Blueprint $table) {
    $table->id();
    $table->foreignId('member_id')->constrained()->cascadeOnDelete();
    $table->foreignId('book_id')->constrained()->restrictOnDelete();
    $table->date('borrowed_at');
    $table->date('due_at');
    $table->date('returned_at')->nullable();
    $table->timestamps();
});
```

- `foreignId('member_id')->constrained()` membuat kolom dan foreign key ke `members.id` (nama tabel
  ditebak dari nama kolom).
- Database menolak peminjaman dengan `member_id` yang tidak ada.
- `cascadeOnDelete()`: kalau anggota dihapus, semua peminjamannya ikut terhapus.
- `restrictOnDelete()`: buku yang punya riwayat peminjaman **tidak boleh** dihapus.

Pilih sesuai arti datanya. Untuk data penting seperti transaksi, biasanya kamu tidak ingin ikut
terhapus diam-diam.

### Mengubah tabel yang sudah ada

Jangan mengedit migration lama yang sudah dijalankan di tempat lain. Buat migration baru:

```bash
php artisan make:migration add_phone_to_members_table
```

```php
public function up(): void
{
    Schema::table('members', function (Blueprint $table) {
        $table->string('phone', 20)->nullable()->after('email');
    });
}

public function down(): void
{
    Schema::table('members', function (Blueprint $table) {
        $table->dropColumn('phone');
    });
}
```

## 4. Seeder dan factory: data contoh

Factory membuat data palsu yang masuk akal, seeder menjalankannya:

```php
// database/seeders/DatabaseSeeder.php
Member::factory()->count(20)->create();
```

Dengan `migrate:fresh --seed`, setiap anggota tim punya data contoh yang sama untuk dicoba.

## 5. Query builder: SQL lewat method PHP

```php
use Illuminate\Support\Facades\DB;

$buku = DB::table('books')
    ->where('stock', '>', 0)
    ->where('title', 'like', '%' . $cari . '%')
    ->orderBy('title')
    ->limit(10)
    ->get();
```

Laravel menyusunnya menjadi SQL dengan **parameter binding**, kurang lebih:

```sql
select * from books where stock > ? and title like ? order by title asc limit 10
```

Nilai `$cari` dikirim terpisah, sehingga aman dari SQL injection, sama seperti `$1` di Node.

### Bagian yang tetap berbahaya

Method yang menerima SQL mentah (`whereRaw`, `selectRaw`, `orderByRaw`, `DB::select`) **tidak**
otomatis aman kalau kamu menempelkan input ke dalamnya:

```php
// BERBAHAYA
DB::select("select * from books where title = '$judul'");
Book::whereRaw("title = '$judul'")->get();

// AMAN: pakai ? dan kirim nilai terpisah
DB::select('select * from books where title = ?', [$judul]);
Book::whereRaw('title = ?', [$judul])->get();
```

Nama kolom untuk pengurutan tidak bisa dijadikan parameter. Pakai daftar putih:

```php
$kolom = in_array($request->query('urut'), ['title', 'price'], true) ? $request->query('urut') : 'id';
DB::table('books')->orderBy($kolom)->get();
```

(Penjelasan lengkap kenapa `ORDER BY` tidak bisa memakai parameter ada di
[Node dan PostgreSQL](../../../../level-2-backend-nodejs/materi-teori/03-database-sql-postgresql/02-node-dan-postgresql/teori.md).)

## 6. Transaction: semua atau tidak sama sekali

Meminjam buku berarti dua perubahan: stok berkurang **dan** catatan peminjaman bertambah. Kalau
yang kedua gagal, yang pertama harus dibatalkan:

```php
DB::transaction(function () use ($member, $book) {
    $book = Book::lockForUpdate()->findOrFail($book->id); // kunci baris selama transaksi
    if ($book->stock < 1) {
        throw new \DomainException('Stok habis');
    }
    $book->decrement('stock');
    $member->loans()->create([
        'book_id' => $book->id,
        'borrowed_at' => now(),
        'due_at' => now()->addDays(7),
    ]);
});
```

Kalau ada exception di dalam fungsi, semua perubahan dibatalkan (*rollback*). `lockForUpdate()`
mencegah dua orang meminjam eksemplar terakhir pada saat yang sama.

## Kesalahan umum

- Mengubah struktur database lewat GUI, bukan migration.
- Mengedit migration lama yang sudah dijalankan orang lain.
- `migrate:fresh` di production.
- Menyimpan uang sebagai `float`.
- Mengandalkan validasi saja tanpa `unique` atau foreign key di database.
- Menempelkan input ke `whereRaw` atau `DB::select`.

## Ringkasan

- Migration adalah riwayat struktur database di kode. Perubahan baru = migration baru.
- Tipe kolom, `unique`, `nullable`, dan foreign key menjaga kebenaran data di level database.
- Query builder memakai parameter binding. Method `Raw` tetap butuh `?`. Nama kolom pakai daftar putih.
- Transaction membuat beberapa perubahan berhasil semua atau batal semua.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [05-database-migration](../../../materi-praktikum/05-database-migration/TUGAS.md) soal 01–03.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [Eloquent](../../06-eloquent-orm/01-model-relasi-dan-n-plus-1/teori.md).
