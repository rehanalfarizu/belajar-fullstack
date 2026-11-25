# Soal Teori: PHP Modern

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Terjemahkan ke PHP

```js
const anggota = [
  { nama: "Sari", poin: 120 },
  { nama: "Dodi", poin: 40 },
  { nama: "Rina", poin: 75 },
];
const aktif = anggota.filter((a) => a.poin >= 50);
const nama = aktif.map((a) => a.nama);
console.log(`Anggota aktif: ${nama.length}`);
```

## Soal 2: Tebak hasilnya

```php
$kota = 'Yogyakarta';
echo "Saya di $kota";
echo 'Saya di $kota';
echo 'Saya di ' . $kota;
```

## Soal 3: strict_types

```php
<?php
declare(strict_types=1);

function luas(int $p, int $l): int { return $p * $l; }

echo luas(4, 5);
echo luas("4", 5);
```

Apa yang terjadi di baris terakhir? Kenapa perilaku ini bagus?

## Soal 4: Key yang hilang

```php
$nilai = [80, 45, 90, 30];
$lulus = array_filter($nilai, fn ($n) => $n >= 60);
echo json_encode($lulus);
```

Apa yang tercetak? Kenapa bisa mengejutkan frontend? Bagaimana memperbaikinya?

## Soal 5: match

Tulis fungsi `kategoriUmur(int $umur): string` dengan `match (true)`:
di bawah 13 → `anak`, 13–17 → `remaja`, 18 ke atas → `dewasa`. Apa yang terjadi kalau sebuah
`match` tanpa `default` tidak menemukan yang cocok?

## Soal 6: Class yang menjaga dirinya

Tulis class `Anggota` dengan property `readonly` `nama` (string) dan `poin` (int). Constructor
menolak nama kosong dan poin negatif dengan `InvalidArgumentException`. Lalu jelaskan apa yang
terjadi pada `$a->poin = 999;`.

## Soal 7: Enum

Kenapa `enum StatusPinjam: string { case Kembali = 'kembali'; ... }` lebih baik daripada menyimpan
status sebagai teks bebas? Apa beda `StatusPinjam::from('hilang')` dan
`StatusPinjam::tryFrom('hilang')`?

## Soal 8: Benar atau salah

a. `'5' + '3'` di PHP 8 menghasilkan `'53'`.
b. Menyalin array ke variabel lain (`$b = $a;`) lalu mengubah `$b` juga mengubah `$a`.
c. `->` dipakai untuk mengakses isi object, `::` untuk isi class atau enum.
d. `declare(strict_types=1);` boleh ditulis di tengah file.
