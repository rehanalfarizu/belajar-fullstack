# Kunci Jawaban: Array dan Method Array

Semua output sudah dicek dengan Node.js 22.

---

## Soal 1

a. `map`
b. `filter`
c. `find`
d. `some`
e. `reduce`

## Soal 2

```text
2         Andi dan Citra
Budi      pesanan pertama dengan total > 50.000
true      semua minimal 30.000
-1        tidak ada pelanggan bernama Eko
```

## Soal 3

Setelah `filter`, yang tersisa Budi (120.000) dan Dewi (75.000).

| Putaran | `p.pelanggan` | `jumlah` sebelum | `jumlah` sesudah |
|---|---|---|---|
| 1 | Budi | 0 | 120000 |
| 2 | Dewi | 120000 | 195000 |

`belumDibayar` = **195000**.

## Soal 4

```javascript
const label = pesanan
  .filter((p) => !p.lunas)
  .map((p) => `#${p.id} ${p.pelanggan}`);
```

## Soal 5

```javascript
const terbesar = [...pesanan].sort((a, b) => b.total - a.total);
```

`[...pesanan]` membuat array baru berisi objek-objek yang sama, sehingga `sort` mengubah
urutan salinan, bukan array asli.

## Soal 6

`find` tidak menemukan apa pun dan mengembalikan `undefined`. Baris kedua error:
`TypeError: Cannot read properties of undefined (reading 'pelanggan')`.

Versi aman:

```javascript
const cari = pesanan.find((p) => p.id === 10);
if (cari) {
  console.log(cari.pelanggan);
} else {
  console.log("Pesanan tidak ditemukan");
}
```

Atau singkatnya `console.log(cari?.pelanggan)`, yang menghasilkan `undefined` tanpa error.
Tanda `?.` dibahas di topik [object dan destructuring](../06-object-dan-destructuring/teori.md).

## Soal 7

Output: `[1, 100, 25, 5]`. Tanpa pembanding, angka diurutkan sebagai teks: "1" < "100" <
"25" < "5", karena teks dibandingkan huruf demi huruf dari kiri.

```javascript
[5, 25, 100, 1].sort((a, b) => a - b); // [1, 5, 25, 100]
```

## Soal 8

```text
[1, 2, 3]
[6, 2, 4]
```

`map` tidak mengubah `angka`, jadi `dobel` dihitung dari `[3, 1, 2]`. Tapi `sort` **mengubah**
array aslinya. Variabel `urut` dan `angka` sekarang menunjuk ke array yang sama, yang sudah
terurut.

## Soal 9

Output: `[undefined, undefined]`. Dengan kurung kurawal, arrow function butuh `return`
eksplisit. Tanpa itu, fungsi mengembalikan `undefined`.

```javascript
const setelahPajak = harga.map((h) => h * 1.11);             // cara 1: tanpa kurung kurawal
const setelahPajak2 = harga.map((h) => { return h * 1.11; }); // cara 2: dengan return
```

## Soal 10

```javascript
const namaLunas = [];
for (const p of pesanan) {
  if (p.lunas) {
    namaLunas.push(p.pelanggan);
  }
}
// ["Andi", "Citra"]
```

Kalau kamu bisa menulis versi ini dengan lancar, kamu benar-benar paham apa yang dilakukan
`filter` dan `map`.
