# Kunci Jawaban: Variabel, Tipe Data, dan Operator

Semua output sudah dicek dengan Node.js 22.

---

## Soal 1

a. `const` (misalnya `const TARIF_PAJAK = 0.11;`)
b. `let`
c. `const`
d. `let`

## Soal 2

```text
number
string
boolean
object
undefined
```

`typeof null` menghasilkan `"object"`. Ini kesalahan desain lama JavaScript yang
dipertahankan supaya program lama tidak rusak. Untuk mengecek `null`, tulis `nilai === null`.

## Soal 3

```text
55       "5" + 5: ada string, jadi digabung
25       * hanya untuk angka, "5" diubah ke 5
105      5 + 5 = 10 dulu, lalu 10 + "5" = "105"
555      "5" + 5 = "55", lalu "55" + 5 = "555"
NaN      "halo" tidak bisa diubah ke angka
```

## Soal 4

```text
25
NaN      Number menolak seluruh teks kalau ada huruf
25       parseFloat mengambil angka di depan
0        teks kosong dianggap 0 oleh Number
5
```

Baris ketiga dan keempat adalah alasan kamu harus memilih dengan sadar: input `""` dari form
kosong menjadi `0` dengan `Number`, padahal pengguna tidak mengisi apa-apa.

## Soal 5

```text
false
true
```

`NaN` tidak sama dengan nilai apa pun, termasuk `NaN` lain. Jadi `x === NaN` selalu `false`,
bahkan kalau `x` memang `NaN`. Pakai `Number.isNaN(x)`.

## Soal 6

a. `n % 2 !== 0` (atau `n % 2 === 1` untuk bilangan positif)
b. `tahun % 4 === 0`
c. `totalMenit % 60` → 15

## Soal 7

`10 → 15 → 30 → 26`. Output: **26**.

## Soal 8

Komputer menyimpan pecahan dalam bentuk biner. Angka seperti 0,1 tidak bisa disimpan persis,
sehingga hasil penjumlahannya `0.30000000000000004`.

Untuk harga, simpan sebagai bilangan bulat dalam satuan terkecil: `const harga = 15500;`
(rupiah). Untuk mata uang dengan sen, simpan dalam sen (misalnya 1550 untuk $15,50), lalu
ubah ke format tampilan hanya saat ditampilkan.

## Soal 9

```javascript
console.log(`Pesanan ${id} atas nama ${nama} berjumlah ${jumlah} item`);
```
