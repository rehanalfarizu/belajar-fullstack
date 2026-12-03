# Soal Teori: TypeScript Dasar

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Kapan tipe diperiksa?

Benar atau salah? Jelaskan.

a. TypeScript memeriksa tipe saat program berjalan di browser.
b. Kode TypeScript harus diterjemahkan ke JavaScript sebelum dijalankan.
c. Kalau data dari API ternyata berbeda bentuk dengan interface, TypeScript akan menampilkan
   error saat aplikasi dipakai pengguna.

## Soal 2: Mana yang error?

Tandai baris yang menghasilkan error dari pemeriksa TypeScript (mode `strict`):

```typescript
let jumlah = 3;
jumlah = 5;                 // a
jumlah = "lima";            // b
const nama = "Rina";
const panjang = nama.length; // c
function kali(a: number, b: number) {
  return a * b;
}
kali(2, 3);                 // d
kali(2, "3");               // e
```

## Soal 3: Tulis interface

Tulis `interface Mahasiswa` dengan: `nim` (teks), `nama` (teks), `ipk` (angka), `aktif`
(benar/salah), dan `email` yang boleh tidak ada.

## Soal 4: Union

Tulis tipe `Peran` yang hanya boleh `"admin"`, `"kasir"`, atau `"pelanggan"`. Lalu jelaskan
apa yang terjadi kalau seseorang menulis `const p: Peran = "Admin";`.

## Soal 5: Narrowing

```typescript
function tampilkan(nilai: number | string) {
  return nilai.toUpperCase();
}
```

Kenapa TypeScript memberi error di sini? Perbaiki supaya angka ditampilkan dengan dua angka di
belakang koma (`toFixed(2)`) dan teks diubah ke huruf besar.

## Soal 6: Bahaya `any`

```typescript
const data: any = JSON.parse('{"nama":"Kopi"}');
console.log(data.harga.toFixed(0));
```

Apakah pemeriksa TypeScript memberi error? Apa yang terjadi saat dijalankan?

## Soal 7: Props React

Tulis interface props dan komponen `TombolAksi` yang menerima `label` (teks, wajib),
`varian` (`"utama"` atau `"bahaya"`, opsional, bawaan `"utama"`), dan `onKlik` (fungsi tanpa
parameter yang tidak mengembalikan apa-apa).

## Soal 8: Kenapa perusahaan memakainya?

Dalam 3 sampai 4 kalimat, jelaskan ke pewawancara kenapa tim memakai TypeScript dan apa
batasannya.
