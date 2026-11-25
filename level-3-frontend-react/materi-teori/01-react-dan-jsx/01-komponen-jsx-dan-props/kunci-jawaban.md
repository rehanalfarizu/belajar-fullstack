# Kunci Jawaban: Komponen, JSX, dan Props

Perilaku JSX (fragment, `key`, `&&` dengan 0, teks di `{}`) sudah dicek dengan React 19 di
browser Chromium.

---

## Soal 1

1. Nama komponen `profil` harus diawali huruf besar: `Profil`.
2. Tiga elemen dikembalikan tanpa induk: bungkus dengan `<>...</>` atau elemen lain.
3. `class` → `className`.
4. `<img ...>` harus ditutup: `<img ... />`.
5. `for` → `htmlFor`.

```jsx
function Profil() {
  return (
    <>
      <h1 className="judul">Profil</h1>
      <img src="foto.jpg" alt="Foto" />
      <label htmlFor="nama">Nama</label>
    </>
  );
}
```

## Soal 2

```text
Rp10000
IDR 10000
```

## Soal 3

Tampil **`Total: 1500010000`**. `harga` dikirim sebagai teks `"15000"`, dan teks + angka adalah
penggabungan teks.

```jsx
<Total harga={15000} ongkir={10000} />
// Total: 25000
```

## Soal 4

```jsx
function Peringatan({ children }) {
  return (
    <aside className="peringatan">
      <strong>Perhatian</strong>
      {children}
    </aside>
  );
}
```

## Soal 5

a.

```jsx
function DaftarTugas({ tugas }) {
  return (
    <ul>
      {tugas.map((t) => (
        <li key={t.id}>{t.judul}</li>
      ))}
    </ul>
  );
}
```

b. Saat tugas pertama dihapus, tugas kedua pindah ke index 0. React mengira elemen dengan key 0
   masih elemen yang sama, padahal isinya sudah berbeda. Kalau setiap baris punya state sendiri
   (misalnya kotak centang atau isian edit), state itu bisa menempel ke tugas yang salah. `id`
   tetap sama ke mana pun datanya berpindah.

c. Daftar tetap tampil, tapi muncul peringatan di console:
   `Each child in a list should have a unique "key" prop.` React lalu memakai urutan sebagai
   patokan, dengan masalah yang sama seperti b.

## Soal 6

```jsx
// a
<span>{stok === 0 ? "Habis" : "Tersedia"}</span>

// b
{isAdmin && <button>Edit</button>}

// c (di dalam komponen, sebelum return utama)
if (items.length === 0) return <p>Keranjang kosong</p>;
```

## Soal 7

Tampil angka **`0`** di dalam `<div>`. `0 && ...` menghasilkan `0`, dan React menampilkan angka.

```jsx
<div>{jumlah > 0 && <span>{jumlah} pesan baru</span>}</div>
```

## Soal 8

Contoh:

```text
App
├── Header
│   ├── Logo
│   └── Menu
├── FormCari
├── DaftarProduk
│   └── KartuProduk (satu per produk)
│       └── TombolBeli (opsional, kalau dipakai di tempat lain juga)
└── Footer
```

Tidak ada satu jawaban benar. Yang penting setiap komponen punya satu tanggung jawab yang jelas,
dan bagian yang berulang (kartu produk) menjadi komponen sendiri.

## Soal 9

Props adalah data milik komponen induk dan hanya untuk dibaca. Menimpa variabel props
membingungkan pembaca kode (nilai `judul` berbeda di atas dan di bawah), dan kebiasaan ini mudah
berlanjut ke mengubah isi object props, yang bisa merusak data milik induk.

Buat variabel baru:

```jsx
function Kartu({ judul }) {
  const judulBesar = judul.toUpperCase();
  return <h2>{judulBesar}</h2>;
}
```
