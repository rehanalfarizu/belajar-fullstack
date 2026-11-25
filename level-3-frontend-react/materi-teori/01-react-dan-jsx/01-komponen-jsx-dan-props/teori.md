# Komponen, JSX, dan Props: Membangun Tampilan dari Potongan Kecil

> Waktu baca: 30 menit. Buat proyek Vite + React
> ([panduan setup](../../../software/01-react-dan-vite-install.md)) dan ketik contohnya di
> `src/App.jsx`. Contoh di sini dicek dengan React 19 di browser Chromium.
>
> Prasyarat: [DOM dan event](../../../../level-1-dasar-web/materi-teori/03-javascript-fundamental/11-dom-dan-event/teori.md)
> (terutama bagian "data → render") dan [object dan destructuring](../../../../level-1-dasar-web/materi-teori/03-javascript-fundamental/06-object-dan-destructuring/teori.md).

## Kenapa ini penting

Di mini proyek todo list Minggu 7, kamu menulis fungsi `render()` sendiri, membuat elemen
dengan `createElement`, dan harus ingat memanggil `render()` setiap data berubah. React
mengambil alih semua itu. Kamu cukup menulis **seperti apa tampilan untuk data tertentu**, dan
React yang memperbarui DOM.

React adalah library frontend yang paling banyak diminta di lowongan web developer yang kita
audit. Konsep di topik ini (komponen, props, list, kondisi) dipakai di setiap file React.

## Komponen: fungsi yang mengembalikan tampilan

```jsx
function Sapaan() {
  return <h1>Halo, selamat datang!</h1>;
}

export default function App() {
  return (
    <main>
      <Sapaan />
      <Sapaan />
    </main>
  );
}
```

- Komponen adalah **fungsi JavaScript biasa** yang mengembalikan JSX.
- Nama komponen **wajib diawali huruf besar** (`Sapaan`, bukan `sapaan`). Dari huruf besar
  itulah React tahu `<Sapaan />` adalah komponen buatanmu, bukan tag HTML.
- Komponen bisa dipakai berkali-kali, seperti fungsi yang dipanggil berkali-kali.

Analogi: komponen adalah **cetakan** (ingat analogi class), dan setiap `<Sapaan />` adalah satu
hasil cetakan.

## JSX: HTML di dalam JavaScript, dengan beberapa aturan

JSX terlihat seperti HTML, tapi sebenarnya JavaScript. Karena itu ada beberapa perbedaan:

| HTML | JSX | Kenapa |
|---|---|---|
| `class="kartu"` | `className="kartu"` | `class` adalah kata kunci JavaScript |
| `for="email"` | `htmlFor="email"` | `for` juga kata kunci |
| `<img>`, `<br>`, `<input>` | `<img />`, `<br />`, `<input />` | Semua tag harus ditutup |
| `onclick="..."` | `onClick={fungsi}` | Nama event *camelCase*, isinya fungsi |
| `style="color: red"` | `style={{ color: "red" }}` | Style berupa object |

Satu komponen harus mengembalikan **satu** elemen induk. Kalau tidak ingin menambah `<div>`,
pakai *fragment*:

```jsx
return (
  <>
    <h1>Judul</h1>
    <p>Isi</p>
  </>
);
```

### Kurung kurawal: masuk ke JavaScript

Di dalam JSX, `{ ... }` artinya "di sini tulis ekspresi JavaScript":

```jsx
const nama = "Rina";
const harga = 15000;

<p>Halo {nama}, totalnya Rp{harga.toLocaleString("id-ID")}</p>
// Halo Rina, totalnya Rp15.000
```

Yang boleh di dalam `{}` hanya **ekspresi** (sesuatu yang menghasilkan nilai): variabel,
perhitungan, pemanggilan fungsi, ternary. `if` dan `for` tidak bisa ditulis langsung di sana.

Teks di dalam `{}` selalu ditampilkan sebagai teks biasa. `{"<b>tebal</b>"}` tampil sebagai
`<b>tebal</b>` apa adanya, bukan huruf tebal. Ini sebabnya React secara bawaan aman dari XSS
yang kamu pelajari di topik DOM.

## Props: input untuk komponen

Props adalah cara mengirim data ke komponen, seperti parameter fungsi.

```jsx
function KartuProduk({ nama, harga, diskon = 0 }) {
  const hargaAkhir = harga - diskon;
  return (
    <article className="kartu">
      <h3>{nama}</h3>
      <p>Rp{hargaAkhir.toLocaleString("id-ID")}</p>
    </article>
  );
}

<KartuProduk nama="Kopi Susu" harga={18000} diskon={3000} />
// Kopi Susu, Rp15.000
```

- Props diterima sebagai **satu object**, dan biasanya langsung dibongkar dengan destructuring.
- Nilai bawaan seperti `diskon = 0` bekerja persis seperti parameter fungsi.
- Teks boleh ditulis dengan tanda kutip (`nama="Kopi Susu"`), tapi **angka, boolean, object,
  array, dan fungsi harus dengan `{}`**. `harga="18000"` mengirim **teks**, dan `harga + ongkir`
  akan menjadi penggabungan teks seperti di Fase 2.

### Props hanya untuk dibaca

Komponen **tidak boleh mengubah** props-nya sendiri. Kalau `KartuProduk` menulis
`nama = "lain"`, itu tanda desainnya salah. Data yang berubah disimpan di *state* (topik
berikutnya), di komponen yang memilikinya.

### `children`: isi di antara tag

```jsx
function Kartu({ judul, children }) {
  return (
    <section className="kartu">
      <h2>{judul}</h2>
      {children}
    </section>
  );
}

<Kartu judul="Promo">
  <p>Diskon 20% untuk member.</p>
  <button>Lihat</button>
</Kartu>
```

`children` berisi apa pun yang ditulis di antara tag pembuka dan penutup. Pola ini dipakai untuk
komponen pembungkus: kartu, modal, layout halaman.

## Menampilkan daftar: `map` dan `key`

```jsx
function DaftarProduk({ items }) {
  return (
    <ul>
      {items.map((p) => (
        <li key={p.id}>{p.nama}</li>
      ))}
    </ul>
  );
}
```

`map` dari Fase 2 dipakai di sini: ubah setiap data menjadi elemen JSX.

Setiap elemen di daftar butuh **`key`** yang unik dan **stabil**. React memakai `key` untuk tahu
elemen mana yang ditambah, dihapus, atau berpindah, sehingga hanya bagian itu yang diperbarui.
Tanpa `key`, browser menampilkan peringatan di console:
`Each child in a list should have a unique "key" prop.`

Pakai `id` dari data. Hindari index array (`key={i}`) untuk daftar yang bisa berubah urutan atau
dihapus: kalau item pertama dihapus, semua index bergeser, dan React bisa memasangkan isi form
atau state ke baris yang salah.

## Menampilkan sesuai kondisi

Tiga cara, pilih sesuai kebutuhan:

```jsx
// 1. if + return lebih awal: untuk kasus berbeda total
function DaftarProduk({ items }) {
  if (items.length === 0) return <p>Belum ada produk.</p>;
  return <ul>{/* ... */}</ul>;
}

// 2. ternary: pilih satu dari dua
<span>{p.stok === 0 ? "Habis" : `Stok ${p.stok}`}</span>

// 3. &&: tampilkan atau tidak sama sekali
{diskon > 0 && <span className="badge">Hemat Rp{diskon}</span>}
```

### Jebakan angka 0 dengan `&&`

```jsx
const jumlah = 0;
<p>{jumlah && <b>Ada {jumlah} item</b>}</p>   // menampilkan "0" di halaman!
<p>{jumlah > 0 && <b>Ada {jumlah} item</b>}</p> // tidak menampilkan apa-apa ✓
```

`0 && ...` menghasilkan `0`, dan React menampilkan angka 0. Sementara `false`, `null`, dan
`undefined` tidak ditampilkan sama sekali. Selalu buat sisi kiri `&&` berupa boolean.

## Memecah tampilan menjadi komponen

Cara berpikirnya sama dengan dekomposisi di computational thinking. Lihat desain halaman, lalu
kotak-kotakkan:

```text
App
├── Header
├── FormCari
└── DaftarProduk
    └── KartuProduk (banyak)
```

Aturan praktis: kalau sebuah bagian dipakai lebih dari sekali, atau satu file mulai sulit
dibaca (lebih dari sekitar 100 baris), pecah menjadi komponen sendiri. Satu komponen per file,
nama file sama dengan nama komponen (`KartuProduk.jsx`).

## Kesalahan umum

- **Nama komponen huruf kecil**, sehingga React menganggapnya tag HTML.
- **`class` alih-alih `className`.**
- **Mengembalikan dua elemen tanpa induk** atau fragment.
- **Angka sebagai teks**: `harga="18000"`.
- **Lupa `key`**, atau memakai index untuk daftar yang bisa berubah.
- **`{jumlah && ...}` dengan angka.**
- **Mengubah props di dalam komponen.**

## Ringkasan

- Komponen = fungsi berhuruf besar yang mengembalikan JSX.
- JSX: `className`, `htmlFor`, tag selalu ditutup, satu induk (atau fragment), `{}` untuk ekspresi.
- Props = input komponen (dibaca saja); `children` = isi di antara tag.
- Daftar: `map` + `key` unik dan stabil (pakai `id`).
- Kondisi: `if` + `return`, ternary, atau `&&` dengan sisi kiri boolean.

## Lanjut

- Praktikum: [JSX dan component](../../../materi-praktikum/01-latihan-react/soal/01-jsx-dan-component.md),
  [props dan children](../../../materi-praktikum/01-latihan-react/soal/02-props-dan-state.md),
  [list dan key](../../../materi-praktikum/01-latihan-react/soal/04-list-dan-key.md), dan
  [conditional rendering](../../../materi-praktikum/01-latihan-react/soal/05-conditional-rendering.md).
- Tutorial: [membuat React app pertama](../../../tutorial/01-membuat-react-app-pertama.md).
- Topik berikutnya: [State dan event](../../02-react-hooks/01-state-dan-event/teori.md).
