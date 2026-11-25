# Soal Teori: Perulangan

Tebak di kertas dengan tabel telusur, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Berapa kali?

Berapa kali `console.log` dijalankan di setiap perulangan?

```javascript
for (let i = 0; i < 5; i++) console.log(i);   // a
for (let i = 1; i <= 5; i++) console.log(i);  // b
for (let i = 0; i <= 10; i += 2) console.log(i); // c
for (let i = 10; i > 0; i -= 3) console.log(i);  // d
```

Untuk d, tulis juga nilai `i` yang ditampilkan.

## Soal 2: Tabel telusur

```javascript
let hasil = 1;
for (let i = 1; i <= 4; i++) {
  hasil *= i;
}
console.log(hasil);
```

Buat tabel (`i`, `hasil`) lalu tentukan output-nya. Fungsi apa yang sebenarnya dihitung?

## Soal 3: Akumulator di tempat yang salah

```javascript
const belanja = [20000, 15000, 5000];
for (const harga of belanja) {
  let total = 0;
  total += harga;
}
```

a. Kenapa `total` tidak bisa dipakai setelah perulangan selesai?
b. Kalau `console.log(total)` ditaruh di dalam perulangan, angka berapa saja yang muncul?
c. Perbaiki kodenya.

## Soal 4: Kurang atau lebih satu

```javascript
const nilai = [4, 8, 15];
let total = 0;
for (let i = 0; i <= nilai.length; i++) {
  total += nilai[i];
}
console.log(total);
```

Apa output-nya, dan kenapa? Perbaiki dengan dua cara berbeda.

## Soal 5: `continue` dan `break`

```javascript
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;
  if (i > 7) break;
  console.log(i);
}
```

Angka apa saja yang ditampilkan?

## Soal 6: Pilih perulangan

Pilih `for`, `for...of`, atau `while`:

a. Menampilkan nama setiap mahasiswa di daftar
b. Mencetak angka 100 sampai 1, mundur
c. Melempar dadu terus sampai keluar angka 6
d. Menampilkan nomor urut dan nama: "1. Andi", "2. Budi"

## Soal 7: Bersarang

```javascript
let hitung = 0;
for (let a = 0; a < 4; a++) {
  for (let b = 0; b < 3; b++) {
    hitung++;
  }
}
console.log(hitung);
```

Berapa output-nya? Kalau kedua batas menjadi 1.000, berapa kali `hitung++` dijalankan?

## Soal 8: Tulis pseudocode

Tulis pseudocode untuk menghitung **berapa banyak** bilangan antara 1 dan 100 yang
merupakan kelipatan 3 **atau** kelipatan 5. Jangan langsung menulis kode JavaScript.
