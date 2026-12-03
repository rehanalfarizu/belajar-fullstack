# Kunci Jawaban: PHP Modern

Semua kode dan hasil di bawah dijalankan dengan PHP 8.3.

---

## Soal 1

```php
$anggota = [
    ['nama' => 'Sari', 'poin' => 120],
    ['nama' => 'Dodi', 'poin' => 40],
    ['nama' => 'Rina', 'poin' => 75],
];
$aktif = array_filter($anggota, fn (array $a): bool => $a['poin'] >= 50);
$nama = array_map(fn (array $a): string => $a['nama'], $aktif);
echo "Anggota aktif: " . count($nama); // Anggota aktif: 2
```

Perhatikan urutan argumen: `array_filter($array, $fungsi)` tetapi `array_map($fungsi, $array)`.

## Soal 2

```
Saya di Yogyakarta
Saya di $kota
Saya di Yogyakarta
```

Hanya kutip dua yang mengganti variabel di dalam teks.

## Soal 3

`luas(4, 5)` mencetak `20`. `luas("4", 5)` melempar `TypeError` (`must be of type int, string
given`). Tanpa `strict_types`, PHP diam-diam mengubah `"4"` menjadi `4`. Dengan `strict_types`,
data yang tipenya salah langsung ketahuan di tempat kesalahannya, bukan menjadi bug yang muncul
jauh kemudian.

## Soal 4

Tercetak `{"0":80,"2":90}`, yaitu **object**, bukan array. `array_filter` mempertahankan key asli
(0 dan 2). Karena key-nya tidak berurutan dari 0, `json_encode` menjadikannya object. Kode
frontend seperti `data.map(...)` akan error karena object tidak punya `.map`.

Perbaikan: `$lulus = array_values(array_filter($nilai, fn ($n) => $n >= 60));` menghasilkan
`[80,90]`.

## Soal 5

```php
function kategoriUmur(int $umur): string
{
    return match (true) {
        $umur < 13 => 'anak',
        $umur <= 17 => 'remaja',
        default => 'dewasa',
    };
}
```

`match` tanpa `default` yang tidak menemukan kecocokan melempar `UnhandledMatchError` (misalnya
`Unhandled match case 5`). Ini lebih aman daripada `switch` yang diam-diam tidak melakukan apa-apa.

## Soal 6

```php
final class Anggota
{
    public function __construct(
        public readonly string $nama,
        public readonly int $poin,
    ) {
        if (trim($nama) === '') {
            throw new InvalidArgumentException('Nama wajib diisi');
        }
        if ($poin < 0) {
            throw new InvalidArgumentException('Poin tidak boleh negatif');
        }
    }
}
```

`$a->poin = 999;` melempar `Error: Cannot modify readonly property Anggota::$poin`. Object yang
valid saat dibuat tidak bisa dirusak setelahnya.

## Soal 7

Teks bebas bisa salah ketik (`'kembalii'`) atau berisi nilai yang tidak dikenal, dan kesalahannya
baru ketahuan jauh kemudian. Enum membatasi pilihan, dan editor bisa memberi saran nama yang benar.

- `from('hilang')` melempar `ValueError` (`"hilang" is not a valid backing value for enum ...`).
- `tryFrom('hilang')` mengembalikan `null`, cocok kalau kamu ingin menangani nilai tidak dikenal
  sendiri.

## Soal 8

a. **Salah.** `+` adalah penjumlahan, hasilnya `8`. Untuk menyambung teks pakai `.`. Teks yang bukan
   angka (`'a' + 'b'`) bahkan melempar `TypeError: Unsupported operand types: string + string`.
b. **Salah.** Array disalin. Mengubah `$b` tidak mengubah `$a`. (Object berbeda: variabel berbagi
   object yang sama, seperti di JavaScript.)
c. **Benar.**
d. **Salah.** Harus menjadi perintah pertama setelah `<?php`. Di tempat lain, PHP menolaknya.
