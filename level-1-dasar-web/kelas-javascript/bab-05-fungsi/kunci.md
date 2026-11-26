# Kunci Bab 5. Fungsi

[Kembali ke materi](materi.md)

## Level 1

```js
function celsiusKeFahrenheit(c) {
  return (c * 9) / 5 + 32;
}

const fahrenheitKeCelsius = (f) => ((f - 32) * 5) / 9;
```

## Level 2

```js
const subtotal = (harga, jumlah) => harga * jumlah;
const diskon = (nilai, persen) => (nilai * persen) / 100;
const pajak = (nilai) => (nilai * 11) / 100;

function totalTagihan(harga, jumlah, persenDiskon = 0) {
  const kotor = subtotal(harga, jumlah);
  const setelahDiskon = kotor - diskon(kotor, persenDiskon);
  return Math.round(setelahDiskon + pajak(setelahDiskon));
}
```

Karena setiap fungsi kecil bisa diuji sendiri, kalau `totalTagihan` salah kamu tahu bagian mana yang
perlu dicek. Inilah alasan memecah fungsi besar.

## Level 3

```js
function ulangi(n, aksi) {
  const hasil = [];
  for (let i = 1; i <= n; i++) {
    hasil.push(aksi(i));
  }
  return hasil;
}

function buatPengali(faktor) {
  return (angka) => angka * faktor;
}
```

**Closure:** fungsi yang dibuat di dalam fungsi lain tetap bisa memakai variabel fungsi luarnya, bahkan
setelah fungsi luar selesai. `kaliDua` "membawa" `faktor = 2`, `kaliSepuluh` membawa `faktor = 10`. Pola
ini dipakai terus di event handler (bab 10) dan di React.
