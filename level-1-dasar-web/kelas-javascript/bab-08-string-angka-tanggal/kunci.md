# Kunci Bab 8. String, Angka, dan Tanggal

[Kembali ke materi](materi.md)

## Level 1

```js
function rapikanNama(teks) {
  return teks
    .split(" ")
    .filter((k) => k !== "")
    .map((k) => k[0].toUpperCase() + k.slice(1).toLowerCase())
    .join(" ");
}

function inisial(nama) {
  return rapikanNama(nama)
    .split(" ")
    .map((k) => k[0])
    .join("");
}
```

`k[0]` mengambil huruf pertama string, seperti indeks array.

## Level 2

```js
const fmt = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

function formatRupiah(n) {
  return fmt.format(n).replace(/\s/, " ");
}

function barisStruk(nama, jumlah, harga) {
  return `${nama} x${jumlah} = ${formatRupiah(jumlah * harga)}`;
}
```

`/\s/` adalah *regular expression* yang cocok dengan karakter spasi jenis apa pun. Formatter dibuat sekali
di luar fungsi, karena membuatnya berulang-ulang cukup berat.

## Level 3

```js
function jatuhTempo(tanggalPinjam, lamaHari) {
  const hasil = new Date(tanggalPinjam);
  hasil.setDate(hasil.getDate() + lamaHari);
  return hasil;
}

function hariTerlambat(jatuhTempo, tanggalKembali) {
  const hari = Math.round((tanggalKembali - jatuhTempo) / (1000 * 60 * 60 * 24));
  return Math.max(hari, 0);
}

function teksJatuhTempo(tanggal) {
  return tanggal.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
```

`new Date(tanggalPinjam)` membuat salinan. Tanpa itu, `setDate` mengubah tanggal pinjam aslinya (seperti
objek di bab 7). `Math.round` dipakai karena pergantian jam musim panas di beberapa negara bisa membuat
selisih hari menjadi 4,96 atau 5,04.
