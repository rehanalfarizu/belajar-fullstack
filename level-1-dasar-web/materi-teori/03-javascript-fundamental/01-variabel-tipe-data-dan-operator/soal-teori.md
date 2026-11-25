# Soal Teori: Variabel, Tipe Data, dan Operator

Tebak di kertas tanpa menjalankan kode, lalu cocokkan dengan
[kunci jawaban](kunci-jawaban.md). Setelah itu jalankan kodenya untuk membuktikan.

---

## Soal 1: `const` atau `let`?

Pilih kata kunci yang tepat untuk setiap variabel:

a. Tarif pajak 11%
b. Total belanja yang ditambah setiap kali barang dimasukkan ke keranjang
c. Nama toko
d. Nomor antrean yang naik satu setiap ada pelanggan baru

## Soal 2: `typeof`

```javascript
console.log(typeof 3.14);
console.log(typeof "3.14");
console.log(typeof false);
console.log(typeof null);
console.log(typeof undefined);
```

## Soal 3: Teks atau angka?

```javascript
console.log("5" + 5);
console.log("5" * 5);
console.log(5 + 5 + "5");
console.log("5" + 5 + 5);
console.log("halo" * 2);
```

## Soal 4: Mengubah input

Tebak hasilnya:

```javascript
console.log(Number("25"));
console.log(Number("25kg"));
console.log(parseFloat("25kg"));
console.log(Number(""));
console.log(parseFloat("3.5") + parseFloat("1.5"));
```

## Soal 5: Mengecek NaN

```javascript
const umur = parseFloat("dua puluh");
console.log(umur === NaN);
console.log(Number.isNaN(umur));
```

Apa output-nya, dan kenapa baris pertama tidak bisa dipakai untuk mengecek `NaN`?

## Soal 6: Modulus

Tulis ekspresi dengan `%` untuk mengecek:

a. Apakah `n` ganjil
b. Apakah `tahun` kelipatan 4
c. Dari `totalMenit = 135`, berapa sisa menit setelah dijadikan jam (hasilnya 15)

## Soal 7: Penugasan singkat

```javascript
let skor = 10;
skor += 5;
skor *= 2;
skor -= 4;
console.log(skor);
```

## Soal 8: Jebakan pecahan

Kenapa `0.1 + 0.2 === 0.3` bernilai `false`? Bagaimana sebaiknya menyimpan harga Rp15.500
di program kasir?

## Soal 9: Template literal

Ubah baris ini menjadi template literal:

```javascript
console.log("Pesanan " + id + " atas nama " + nama + " berjumlah " + jumlah + " item");
```
