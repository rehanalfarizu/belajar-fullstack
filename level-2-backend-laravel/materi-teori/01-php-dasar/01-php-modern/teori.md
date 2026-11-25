# PHP Modern untuk yang Sudah Belajar JavaScript

> Waktu baca: 25 menit. Prasyarat: [JavaScript fundamental](../../../../level-1-dasar-web/materi-teori/03-javascript-fundamental/00-mulai-di-sini.md),
> terutama fungsi, array method, class, dan error handling. Semua contoh di sini dijalankan
> dengan PHP 8.3.

## Kenapa ini penting

Laravel ditulis dengan PHP. Kalau PHP-nya belum nyaman, setiap error Laravel terasa seperti
misteri: apakah ini salah Laravel atau salah ketik PHP? Kabar baiknya, kamu sudah belajar
JavaScript, dan sebagian besar konsepnya sama. Yang berbeda hanya cara menulis dan beberapa
kebiasaan.

## Analogi: pindah ke kota yang bahasanya mirip

Kamu tidak belajar dari nol. Rumah, jalan, dan pasar tetap ada. Yang perlu dipelajari hanya
nama-nama barunya, dan beberapa aturan lokal yang bisa membuatmu tersesat kalau tidak tahu.

## 1. PHP berjalan di server

JavaScript di Level 1 berjalan di browser. PHP berjalan di **server**: browser mengirim request,
PHP menjalankan kode dan menghasilkan HTML atau JSON, lalu hanya hasil itu yang dikirim ke
browser. Pengunjung tidak pernah melihat kode PHP-mu.

Untuk latihan, PHP bisa dijalankan langsung di terminal: `php nama-file.php`.

## 2. Kamus singkat JavaScript → PHP

| JavaScript | PHP |
|---|---|
| `let nama = "Budi";` | `$nama = 'Budi';` (variabel diawali `$`, baris diakhiri `;`) |
| `` `Halo ${nama}` `` | `"Halo $nama"` (hanya kutip **dua**). Kutip satu tidak mengganti variabel |
| `"Halo " + nama` | `'Halo ' . $nama` (titik untuk menyambung teks) |
| `[1, 2, 3]` | `[1, 2, 3]` |
| `{ judul: "A", stok: 3 }` | `['judul' => 'A', 'stok' => 3]` (array asosiatif) |
| `obj.judul` | `$arr['judul']`, atau `$obj->judul` untuk object |
| `arr.length` | `count($arr)` |
| `arr.filter(fn)` | `array_filter($arr, fn)` (urutan argumen berbeda!) |
| `arr.map(fn)` | `array_map(fn, $arr)` |
| `arr.reduce(fn, awal)` | `array_reduce($arr, fn, $awal)` |
| `(x) => x * 2` | `fn ($x) => $x * 2` |
| `x ?? "default"` | `$x ?? 'default'` |
| `console.log(x)` | `echo $x;`, atau `var_dump($x);` untuk melihat tipe |
| `throw new Error("...")` | `throw new InvalidArgumentException('...');` |

Hasil percobaan:

```php
$nama = 'Budi';
echo "Halo $nama";        // Halo Budi
echo 'Halo $nama';        // Halo $nama
echo 'Halo ' . $nama . '!'; // Halo Budi!
```

## 3. `strict_types`: minta PHP lebih galak

Secara bawaan, PHP berusaha mengubah tipe secara otomatis. Baris ini di **paling atas** file
membuatnya tegas:

```php
<?php

declare(strict_types=1);

function hitungDenda(int $hariTerlambat, int $dendaPerHari = 1000): int
{
    if ($hariTerlambat < 0) {
        throw new InvalidArgumentException('Hari terlambat tidak boleh negatif');
    }
    return $hariTerlambat * $dendaPerHari;
}

echo hitungDenda(3);   // 3000
echo hitungDenda("3"); // TypeError: ... must be of type int, string given
```

Tipe di parameter (`int $hariTerlambat`) dan nilai kembali (`: int`) membuat kesalahan ketahuan
saat program dijalankan, di baris yang tepat, bukan diam-diam menghasilkan angka aneh.

### Jebakan `==`

Sama seperti di JavaScript, pakai `===`. Hasil percobaan di PHP 8.3:

| Ekspresi | Hasil |
|---|---|
| `'1' == '01'` | `true` (dua teks angka dibandingkan sebagai angka) |
| `'10' == '1e1'` | `true` |
| `null == false` | `true` |
| `0 == 'a'` | `false` (di PHP 8; di PHP 7 hasilnya `true`) |
| `0 === '0'` | `false` |

## 4. Array: satu tipe untuk list dan "object"

```php
$buku = [
    ['judul' => 'Laskar Pelangi', 'stok' => 3, 'harga' => 85000],
    ['judul' => 'Bumi Manusia', 'stok' => 0, 'harga' => 120000],
    ['judul' => 'Negeri 5 Menara', 'stok' => 5, 'harga' => 95000],
];

$tersedia = array_filter($buku, fn (array $b): bool => $b['stok'] > 0);
$judul = array_map(fn (array $b): string => strtoupper($b['judul']), $tersedia);
$totalStok = array_reduce($buku, fn (int $total, array $b): int => $total + $b['stok'], 0); // 8
```

Dua hal yang mengejutkan orang yang datang dari JavaScript:

1. **`array_filter` mempertahankan key.** Hasil di atas punya key `0` dan `2`, bukan `0` dan `1`.
   Kalau dijadikan JSON, hasilnya bisa menjadi object `{"0":...,"2":...}`, bukan array. Bungkus
   dengan `array_values()` untuk mengurutkan ulang key-nya.
2. **Array disalin saat diberikan ke variabel lain**, tidak seperti JavaScript yang berbagi
   referensi. `usort()` mengubah array yang diberikan, tapi kalau kamu mengurutkan salinannya,
   array asli tetap utuh:

```php
$urut = $buku;
usort($urut, fn (array $a, array $b): int => $b['harga'] <=> $a['harga']);
echo $urut[0]['judul']; // Bumi Manusia (termahal)
echo $buku[0]['judul']; // Laskar Pelangi (asli tidak berubah)
```

Operator `<=>` (*spaceship*) mengembalikan -1, 0, atau 1, persis yang dibutuhkan fungsi urut.

## 5. `match`: switch yang lebih aman

```php
function status(int $stok): string
{
    return match (true) {
        $stok === 0 => 'habis',
        $stok < 3 => 'menipis',
        default => 'aman',
    };
}
// status(0) → habis, status(2) → menipis, status(10) → aman
```

Berbeda dengan `switch`, `match` memakai perbandingan `===`, tidak perlu `break`, dan **melempar
`UnhandledMatchError`** kalau tidak ada yang cocok dan tidak ada `default`. Kesalahan langsung
ketahuan, bukan diam-diam menghasilkan `null`.

## 6. Exception

Polanya sama dengan `try/catch` di JavaScript, tapi kamu bisa menangkap **jenis** error tertentu:

```php
try {
    hitungDenda(-1);
} catch (InvalidArgumentException $e) {
    echo 'Ditolak: ' . $e->getMessage();
}
```

Lempar exception kalau data tidak masuk akal, daripada mengembalikan `false` atau `-1` yang mudah
terlupa diperiksa.

## 7. Class, readonly, interface, dan enum

```php
enum StatusPinjam: string
{
    case Dipinjam = 'dipinjam';
    case Kembali = 'kembali';
    case Terlambat = 'terlambat';

    public function label(): string
    {
        return match ($this) {
            self::Dipinjam => 'Sedang dipinjam',
            self::Kembali => 'Sudah kembali',
            self::Terlambat => 'Terlambat!',
        };
    }
}

StatusPinjam::from('kembali')->label(); // Sudah kembali
StatusPinjam::tryFrom('hilang');        // null
StatusPinjam::from('hilang');           // ValueError: "hilang" is not a valid backing value ...
```

Enum menggantikan teks bebas seperti `'kembali'` yang bisa salah ketik menjadi `'kembalii'`.

```php
interface AturanDenda
{
    public function hitung(int $hari): int;
}

final class DendaHarian implements AturanDenda
{
    public function __construct(private readonly int $perHari) {}

    public function hitung(int $hari): int
    {
        return $hari * $this->perHari;
    }
}

final class Peminjaman
{
    public function __construct(
        public readonly string $judul,
        public readonly int $hariTerlambat,
    ) {
        if (trim($judul) === '') {
            throw new InvalidArgumentException('Judul wajib diisi');
        }
    }

    public function denda(AturanDenda $aturan): int
    {
        return $aturan->hitung($this->hariTerlambat);
    }
}

$p = new Peminjaman('Laskar Pelangi', 30);
echo $p->denda(new DendaHarian(1000)); // 30000
$p->hariTerlambat = 0; // Error: Cannot modify readonly property Peminjaman::$hariTerlambat
```

Yang perlu diperhatikan:

- **Constructor promotion**: `public readonly int $hariTerlambat` di parameter constructor sekaligus
  membuat dan mengisi property. Tidak perlu menulis `$this->x = $x`.
- **`readonly`**: setelah diisi, property tidak bisa diubah. Object yang valid saat dibuat tetap
  valid.
- **Constructor yang menolak data salah**: object `Peminjaman` dengan judul kosong tidak bisa dibuat
  sama sekali.
- **Interface**: `denda()` menerima aturan apa pun yang punya method `hitung`. Aturan baru (misalnya
  denda dengan batas maksimal) bisa ditambah tanpa mengubah class `Peminjaman`.
- `->` untuk mengakses isi object, `::` untuk isi class atau enum (`StatusPinjam::Kembali`).

## 8. Namespace dan Composer (sekilas)

Di Laravel, setiap class ada di **namespace** yang sesuai foldernya, misalnya
`App\Models\Book` di `app/Models/Book.php`. Composer memuat file secara otomatis berdasarkan
aturan ini (*autoload*), jadi kamu tidak perlu menulis `require` untuk setiap file. Kalau muncul
error `Class "App\Services\X" not found`, periksa dulu nama namespace, nama class, dan lokasi
file-nya.

## Kesalahan umum

- Lupa `$` atau `;`.
- Memakai kutip satu lalu heran variabel tidak muncul di teks.
- Memakai `+` untuk menyambung teks (`'a' + 'b'` menghasilkan error, bukan `'ab'`).
- Lupa bahwa `array_filter` mempertahankan key.
- Menulis `declare(strict_types=1);` bukan di baris pertama setelah `<?php`.
- Memakai `==`, lalu terkejut dengan `'1' == '01'`.

## Ringkasan

- PHP berjalan di server; browser hanya menerima hasilnya.
- Konsepnya sama dengan JavaScript, hanya cara menulisnya berbeda: `$`, `.`, `=>`, `->`.
- `strict_types` dan tipe di fungsi membuat kesalahan cepat ketahuan.
- Array PHP adalah list sekaligus "object". `array_filter` mempertahankan key.
- `match`, exception, `readonly`, interface, dan enum membantu menulis kode yang menolak data salah.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [01-php-dasar](../../../materi-praktikum/01-php-dasar/TUGAS.md) soal 01–03.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [mengenal Laravel](../../02-setup-laravel/01-mengenal-laravel/teori.md).
