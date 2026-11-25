# Soal Teori: Komponen, JSX, dan Props

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Temukan kesalahan JSX

Ada lima kesalahan. Temukan dan perbaiki.

```jsx
function profil() {
  return (
    <h1 class="judul">Profil</h1>
    <img src="foto.jpg" alt="Foto">
    <label for="nama">Nama</label>
  );
}
```

## Soal 2: Tebak tampilan

```jsx
function Harga({ nilai, mataUang = "Rp" }) {
  return <span>{mataUang}{nilai * 2}</span>;
}

<Harga nilai={5000} />
<Harga nilai={5000} mataUang="IDR " />
```

## Soal 3: Teks atau angka?

```jsx
function Total({ harga, ongkir }) {
  return <p>Total: {harga + ongkir}</p>;
}

<Total harga="15000" ongkir={10000} />
```

Apa yang tampil? Kenapa? Perbaiki pemanggilannya.

## Soal 4: `children`

Tulis komponen `Peringatan` yang menampilkan kotak dengan judul "Perhatian" dan isi apa pun yang
diletakkan di antara tag-nya, sehingga bisa dipakai seperti ini:

```jsx
<Peringatan>
  <p>Stok tinggal 2.</p>
</Peringatan>
```

## Soal 5: Daftar dan `key`

```jsx
const tugas = [
  { id: 11, judul: "Belajar JSX" },
  { id: 12, judul: "Belajar props" },
];
```

a. Tulis komponen `DaftarTugas` yang menampilkan `tugas` sebagai `<ul>`.
b. Kenapa `key={tugas.indexOf(t)}` atau `key={i}` kurang tepat kalau tugas bisa dihapus?
c. Apa yang terjadi kalau `key` tidak ditulis sama sekali?

## Soal 6: Kondisi

Tulis JSX untuk:

a. Menampilkan `"Habis"` kalau `stok === 0`, dan `"Tersedia"` kalau tidak.
b. Menampilkan tombol `Edit` hanya kalau `isAdmin` bernilai `true`.
c. Menampilkan `<p>Keranjang kosong</p>` dan tidak menampilkan apa pun lagi kalau
   `items.length === 0`.

## Soal 7: Jebakan `&&`

```jsx
function Notifikasi({ jumlah }) {
  return <div>{jumlah && <span>{jumlah} pesan baru</span>}</div>;
}

<Notifikasi jumlah={0} />
```

Apa yang tampil? Perbaiki.

## Soal 8: Memecah komponen

Halaman toko punya: logo dan menu di atas, kolom pencarian, daftar kartu produk (setiap kartu
berisi foto, nama, harga, tombol beli), dan footer. Gambar pohon komponennya.

## Soal 9: Mengubah props

```jsx
function Kartu({ judul }) {
  judul = judul.toUpperCase();
  return <h2>{judul}</h2>;
}
```

Kode ini tampil benar. Kenapa tetap dianggap kebiasaan buruk? Tulis versi yang lebih baik.
