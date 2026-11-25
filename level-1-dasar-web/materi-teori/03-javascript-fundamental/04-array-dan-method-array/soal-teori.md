# Soal Teori: Array dan Method Array

Pakai data ini untuk soal 1–6. Tebak di kertas, lalu cocokkan dengan
[kunci jawaban](kunci-jawaban.md).

```javascript
const pesanan = [
  { id: 1, pelanggan: "Andi", total: 45000, lunas: true },
  { id: 2, pelanggan: "Budi", total: 120000, lunas: false },
  { id: 3, pelanggan: "Citra", total: 30000, lunas: true },
  { id: 4, pelanggan: "Dewi", total: 75000, lunas: false },
];
```

---

## Soal 1: Pilih method

Method apa yang paling tepat untuk:

a. Daftar nama pelanggan saja
b. Pesanan yang belum lunas
c. Pesanan dengan `id` 3
d. Apakah ada pesanan di atas Rp100.000?
e. Jumlah total semua pesanan

## Soal 2: Tebak hasil

```javascript
console.log(pesanan.filter((p) => p.lunas).length);
console.log(pesanan.find((p) => p.total > 50000).pelanggan);
console.log(pesanan.every((p) => p.total >= 30000));
console.log(pesanan.findIndex((p) => p.pelanggan === "Eko"));
```

## Soal 3: Telusuri `reduce`

```javascript
const belumDibayar = pesanan
  .filter((p) => !p.lunas)
  .reduce((jumlah, p) => jumlah + p.total, 0);
```

Buat tabel telusur untuk bagian `reduce`, lalu tentukan nilai `belumDibayar`.

## Soal 4: Tulis kode

Tulis satu rangkaian method (chaining) yang menghasilkan array teks
`["#2 Budi", "#4 Dewi"]`, yaitu pesanan belum lunas dalam format `#id pelanggan`.

## Soal 5: Urutkan tanpa merusak

Tulis kode untuk mendapatkan daftar pesanan dari total terbesar ke terkecil **tanpa**
mengubah urutan array `pesanan` asli.

## Soal 6: `find` yang berbahaya

```javascript
const cari = pesanan.find((p) => p.id === 10);
console.log(cari.pelanggan);
```

Apa yang terjadi? Tulis versi yang aman.

## Soal 7: `sort` angka

```javascript
console.log([5, 25, 100, 1].sort());
```

Apa output-nya, dan kenapa? Perbaiki supaya terurut dari kecil ke besar.

## Soal 8: Mengubah atau tidak?

```javascript
const angka = [3, 1, 2];
const dobel = angka.map((n) => n * 2);
const urut = angka.sort();
console.log(angka);
console.log(dobel);
```

Apa isi `angka` dan `dobel` yang ditampilkan? Kenapa `angka` berubah?

## Soal 9: Bug `map`

```javascript
const harga = [10000, 20000];
const setelahPajak = harga.map((h) => {
  h * 1.11;
});
console.log(setelahPajak);
```

Apa output-nya? Perbaiki dengan dua cara.

## Soal 10: Tulis ulang tanpa method

Tulis ulang kode ini dengan `for...of` (tanpa `filter` dan `map`):

```javascript
const namaLunas = pesanan.filter((p) => p.lunas).map((p) => p.pelanggan);
```
