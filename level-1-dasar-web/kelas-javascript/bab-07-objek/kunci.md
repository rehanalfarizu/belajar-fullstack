# Kunci Bab 7. Objek

[Kembali ke materi](materi.md)

## Level 1

```js
const judulTersedia = (k) => k.filter((b) => b.stok > 0).map((b) => b.judul);
const cariPenulis = (k, nama) => k.filter((b) => b.penulis === nama).map((b) => b.judul);
const totalNilai = (k) => k.reduce((t, b) => t + b.harga * b.stok, 0);
```

## Level 2

```js
function hitungPerKategori(k) {
  const hasil = {};
  for (const b of k) {
    hasil[b.kategori] = (hasil[b.kategori] || 0) + 1;
  }
  return hasil;
}

function kelompokkan(k) {
  const hasil = {};
  for (const b of k) {
    if (!hasil[b.kategori]) {
      hasil[b.kategori] = [];
    }
    hasil[b.kategori].push(b.judul);
  }
  return hasil;
}
```

`(hasil[b.kategori] || 0)`: pertama kali kategori muncul, nilainya `undefined`, dan `undefined || 0`
menghasilkan 0. Pola "hitung frekuensi" ini salah satu yang paling sering dipakai.

## Level 3

```js
function pinjam(katalog, judul) {
  return katalog.map((b) =>
    b.judul === judul && b.stok > 0 ? { ...b, stok: b.stok - 1 } : b,
  );
}
```

Buku yang tidak berubah tetap objek yang sama, buku yang dipinjam menjadi objek baru. Kenapa penting:
kalau data tidak pernah diubah langsung, kamu bisa membandingkan "sebelum" dan "sesudah" dengan mudah, dan
bagian lain program yang masih memegang data lama tidak tiba-tiba berubah. React memakai perbandingan ini
untuk tahu kapan harus menggambar ulang layar.
