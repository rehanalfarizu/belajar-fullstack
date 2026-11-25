# Perulangan: Mengerjakan Hal yang Sama Berkali-kali

> Waktu baca: 20 menit. Siapkan kertas untuk tabel telusur.
> Prasyarat: [kondisi dan fungsi](../02-kondisi-dan-fungsi/teori.md).

## Kenapa ini penting

Menghitung total 3 barang bisa ditulis manual. Menghitung total 3.000 transaksi tidak.
Perulangan membuat komputer mengulang langkah untuk setiap data, berapa pun jumlahnya.

Di soal tes coding dan interview, hampir setiap soal berisi perulangan. Kesalahan yang
paling sering muncul juga dari sini: kurang satu putaran, lebih satu putaran, atau tidak
pernah berhenti.

## `for`: kalau tahu berapa kali

```javascript
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
```

Tiga bagian di dalam kurung, dipisah titik koma:

| Bagian | Contoh | Dijalankan |
|---|---|---|
| Awal | `let i = 1` | Sekali, sebelum putaran pertama |
| Syarat | `i <= 5` | **Sebelum** setiap putaran. Salah → berhenti |
| Langkah | `i++` | **Setelah** setiap putaran |

Urutan sebenarnya: awal → cek syarat → isi → langkah → cek syarat → isi → langkah → ...
sampai syarat salah.

## Tiga pola yang paling sering dipakai

### 1. Akumulator: menjumlahkan

```javascript
let jumlah = 0;            // mulai dari 0, di LUAR perulangan
for (let i = 1; i <= 5; i++) {
  jumlah += i;
}
console.log(jumlah);       // 15
```

| Putaran | `i` | `jumlah` setelahnya |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 2 | 3 |
| 3 | 3 | 6 |
| 4 | 4 | 10 |
| 5 | 5 | 15 |

Variabel akumulator harus dibuat **di luar** perulangan. Kalau dibuat di dalam, nilainya
kembali ke 0 di setiap putaran.

### 2. Kumpulkan yang cocok

```javascript
const kelipatanTujuh = [];
for (let i = 1; i <= 50; i++) {
  if (i % 7 === 0) {
    kelipatanTujuh.push(i);
  }
}
console.log(kelipatanTujuh); // [7, 14, 21, 28, 35, 42, 49]
```

`push` menambah isi ke akhir array. Pola "mulai dari daftar kosong, tambahkan yang cocok"
ini akan kamu temui terus, dan nanti punya bentuk singkat bernama `filter`.

### 3. Hitung yang cocok

```javascript
let banyak = 0;
for (let i = 1; i <= 50; i++) {
  if (i % 7 === 0) banyak++;
}
console.log(banyak); // 7
```

## `for...of`: untuk setiap isi daftar

Kalau datanya sudah berupa daftar, tidak perlu nomor urut:

```javascript
const harga = [15000, 12000, 8000];
let total = 0;
for (const h of harga) {
  total += h;
}
console.log(total); // 35000
```

Lebih pendek dan tidak bisa salah index. Pakai `for` dengan `i` hanya kalau kamu memang
butuh nomor urutnya.

## `while`: kalau tidak tahu berapa kali

```javascript
let n = 0;
while (n * n <= 50) {
  n++;
}
console.log(n); // 8, bilangan pertama yang kuadratnya lebih dari 50
```

`while` cocok untuk "ulangi **sampai** sesuatu terjadi": sampai input benar, sampai saldo
cukup, sampai data habis. Pastikan sesuatu di dalamnya mengubah syarat. Kalau tidak,
perulangan tidak pernah berhenti dan program "macet" (hentikan dengan `Ctrl` + `C`).

## `break` dan `continue`

```javascript
for (const hari of ["Senin", "Selasa", "Rabu"]) {
  if (hari === "Selasa") continue; // lewati putaran ini saja
  console.log(hari);
}
// Senin
// Rabu
```

- `continue`: lewati sisa putaran ini, lanjut ke putaran berikutnya.
- `break`: hentikan perulangan sama sekali. Berguna saat yang dicari sudah ketemu.

## Perulangan bersarang

Perulangan di dalam perulangan, misalnya untuk tabel:

```javascript
for (let baris = 1; baris <= 3; baris++) {
  let teks = "";
  for (let kolom = 1; kolom <= 3; kolom++) {
    teks += baris * kolom + "\t";
  }
  console.log(teks);
}
// 1  2  3
// 2  4  6
// 3  6  9
```

Untuk setiap satu putaran luar, perulangan dalam berjalan **penuh**. Tiga baris × tiga
kolom = sembilan kali isi dijalankan. Kalau datanya 1.000 × 1.000, isinya dijalankan sejuta
kali. Ini alasan perulangan bersarang perlu diwaspadai untuk data besar.

## Menerima angka dari terminal

Beberapa soal meminta program dijalankan dengan argumen, misalnya `node fizzbuzz.js 15`.

```javascript
// node hitung.js 15
const batas = Number(process.argv[2]); // argv[0] = node, argv[1] = nama file
```

Ingat, argumen terminal selalu **string**, jadi ubah dulu ke angka dan cek
`Number.isNaN`.

## Bug klasik: kurang atau lebih satu

```javascript
const nilai = [4, 8, 15];
let total = 0;
for (let i = 0; i <= nilai.length; i++) { // <= seharusnya <
  total += nilai[i];
}
console.log(total); // NaN
```

Index terakhir adalah `nilai.length - 1` (yaitu 2). Dengan `<=`, putaran terakhir membaca
`nilai[3]` yang `undefined`, dan `15 + 27 + undefined` menjadi `NaN`. Selalu telusuri
putaran **pertama** dan **terakhir** di kertas.

## Kesalahan umum

- **Akumulator di dalam perulangan**, sehingga selalu kembali ke 0.
- **`<=` dan `<` tertukar** dengan `.length`.
- **`while` yang tidak pernah berhenti.**
- **Mulai dari index 1** padahal array dimulai dari 0.
- **Lupa mengubah argumen terminal ke angka.**

## Ringkasan

- `for` kalau tahu berapa kali, `for...of` untuk setiap isi daftar, `while` sampai sesuatu terjadi.
- Tiga pola: akumulator (jumlahkan), kumpulkan yang cocok (`push`), hitung yang cocok.
- `continue` melewati satu putaran, `break` menghentikan semuanya.
- Selalu telusuri putaran pertama dan terakhir; index terakhir = `length - 1`.

## Lanjut

- Praktikum: [FizzBuzz](../../../materi-praktikum/03-latihan-javascript/soal/03-fizzbuzz.md).
  Baca lagi bagian urutan pengecekan di [computational thinking](../../../../level-0-dasar-engineering/materi-teori/00-cara-berpikir-programmer/01-computational-thinking/teori.md).
- Latihan logika: [soal 02 jumlah genap](../../../../modul-logika-problem-solving/soal/02-jumlah-genap.md)
  dan [soal 04 pola segitiga](../../../../modul-logika-problem-solving/soal/04-pola-segitiga.md).
- Topik berikutnya: [Array dan method array](../04-array-dan-method-array/teori.md).
