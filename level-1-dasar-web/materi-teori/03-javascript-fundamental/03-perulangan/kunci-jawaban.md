# Kunci Jawaban: Perulangan

Semua output sudah dicek dengan Node.js 22.

---

## Soal 1

a. **5 kali** (0, 1, 2, 3, 4)
b. **5 kali** (1, 2, 3, 4, 5)
c. **6 kali** (0, 2, 4, 6, 8, 10)
d. **4 kali**: 10, 7, 4, 1. Setelah 1, `i` menjadi −2, dan −2 > 0 salah.

## Soal 2

| `i` | `hasil` |
|---|---|
| awal | 1 |
| 1 | 1 |
| 2 | 2 |
| 3 | 6 |
| 4 | 24 |

Output: **24**. Ini **faktorial** 4 (4! = 1 × 2 × 3 × 4).

Perhatikan nilai awalnya 1, bukan 0. Akumulator perkalian dimulai dari 1, karena apa pun
dikali 0 hasilnya 0.

## Soal 3

a. `let total` dibuat **di dalam** blok perulangan, jadi hanya hidup di dalam blok itu. Di luar
   blok, `total` tidak dikenal (`ReferenceError`).
b. `20000`, `15000`, `5000`. Setiap putaran membuat `total` baru yang dimulai dari 0.
c.

```javascript
const belanja = [20000, 15000, 5000];
let total = 0;
for (const harga of belanja) {
  total += harga;
}
console.log(total); // 40000
```

## Soal 4

Output: **NaN**. Dengan `<=`, putaran terakhir memakai `i = 3`, dan `nilai[3]` adalah
`undefined`. `27 + undefined` = `NaN`.

Perbaikan 1:

```javascript
for (let i = 0; i < nilai.length; i++) {
  total += nilai[i];
}
```

Perbaikan 2 (tanpa index, tidak mungkin salah batas):

```javascript
for (const n of nilai) {
  total += n;
}
```

## Soal 5

Output: **1, 3, 5, 7**.

Angka genap dilewati oleh `continue`. Saat `i = 9` (ganjil), syarat `i > 7` benar, jadi
`break` menghentikan perulangan. (`i = 8` sudah dilewati lebih dulu oleh `continue`.)

## Soal 6

a. `for...of`
b. `for` (`let i = 100; i >= 1; i--`)
c. `while` (tidak tahu berapa kali)
d. `for` dengan index (butuh nomor urut). Bisa juga `for...of` dengan `entries()`, yang
   dibahas di topik array.

## Soal 7

Output: **12** (4 × 3).

Kalau keduanya 1.000: **1.000.000** kali. Ini alasan perulangan bersarang perlu diwaspadai
untuk data besar.

## Soal 8

Contoh:

```text
banyak = 0
untuk n dari 1 sampai 100:
    kalau (n habis dibagi 3) atau (n habis dibagi 5):
        banyak = banyak + 1
tampilkan banyak
```

Kalau dijalankan, hasilnya **47**. Kata "atau" di soal adalah petunjuk: satu syarat yang
digabung dengan `||`, sehingga bilangan seperti 15 hanya dihitung **sekali**. Kalau kamu
menulis dua `if` terpisah yang masing-masing menambah `banyak`, 15 terhitung dua kali dan
hasilnya 53.
