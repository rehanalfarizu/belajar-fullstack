# Kunci Bab 6. Array

[Kembali ke materi](materi.md)

## Level 1

```js
const rataRata = (d) => d.reduce((a, b) => a + b, 0) / d.length;

function tertinggi(d) {
  let maks = d[0];
  for (const n of d) {
    if (n > maks) {
      maks = n;
    }
  }
  return maks;
}

const jumlahLulus = (d) => d.filter((n) => n >= 60).length;
const tambahBonus = (d, bonus) => d.map((n) => Math.min(n + bonus, 100));
```

`maks` dimulai dari `d[0]`, bukan 0. Kalau dimulai dari 0, daftar berisi angka negatif semua akan salah.

## Level 2

```js
function totalBelanjaMahal(harga, batas) {
  return harga
    .filter((h) => h > batas)
    .map((h) => h * 0.9)
    .reduce((a, h) => a + h, 0);
}

function tigaTermurah(harga) {
  return [...harga].sort((a, b) => a - b).slice(0, 3);
}
```

`slice(awal, akhir)` mengambil sebagian array **tanpa** mengubah aslinya (akhir tidak ikut). Nilai awal 0
di `reduce` penting: tanpa itu, `reduce` pada array kosong menghasilkan error.

## Level 3

```js
function terbesarKedua(daftar) {
  let pertama = null;
  let kedua = null;
  for (const n of daftar) {
    if (pertama === null || n > pertama) {
      kedua = pertama;
      pertama = n;
    } else if (n < pertama && (kedua === null || n > kedua)) {
      kedua = n;
    }
  }
  return kedua;
}

function adaDuplikat(daftar) {
  return new Set(daftar).size !== daftar.length;
}
```

Telusur `[5, 9, 7, 9]`:

| `n` | `pertama` | `kedua` |
|---|---|---|
| 5 | 5 | null |
| 9 | 9 | 5 |
| 7 | 9 | 7 |
| 9 | 9 | 7 (9 tidak lebih kecil dari `pertama`, dilewati) |

`Set` adalah kumpulan yang tidak menyimpan nilai kembar. Kalau ukurannya lebih kecil dari panjang array,
pasti ada yang kembar. Versi tanpa `Set`: dua perulangan bersarang, membandingkan setiap pasangan. Hasilnya
sama, tapi jauh lebih lambat untuk data besar ([modul logika](../../../modul-logika-problem-solving/README.md) soal 11–12).
