# Bab 1. React dan JSX

> Prasyarat: [Kelas JavaScript](../../../level-1-dasar-web/kelas-javascript/README.md) (terutama bab 6–7, 9–10,
> 15) dan [Kelas Node](../../../level-2-backend-nodejs/kelas-node/README.md) bab 1. Kode contoh di folder
> [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

Di Kelas JavaScript, setiap kali data berubah kamu memanggil fungsi `render` sendiri, membuat elemen dengan
`createElement`, dan menjaga supaya tampilan sesuai data. Untuk aplikasi kecil itu masih bisa. Untuk
aplikasi dengan puluhan bagian yang saling memengaruhi, mudah sekali ada bagian yang lupa diperbarui.

**React** membalik caranya: kamu menulis **seperti apa tampilan untuk data tertentu**, dan React yang
mengurus perubahan DOM-nya.

## 1.1 Persiapan kelas ini (sekali saja)

```bash
cd level-3-frontend-react/kelas-react
npm install
npm run dev
```

Buka alamat yang muncul (biasanya `http://localhost:5173`). Itu **galeri**: daftar semua komponen contoh,
latihan, dan kunci di kelas ini. Klik satu untuk melihatnya. Halaman otomatis diperbarui setiap kali file
disimpan.

Untuk proyekmu sendiri di luar kelas ini, proyek React baru dibuat dengan:

```bash
npm create vite@latest nama-proyek -- --template react
cd nama-proyek
npm install
npm run dev
```

**Vite** adalah alat yang menjalankan server pengembangan, mengubah JSX menjadi JavaScript biasa, dan
nanti membungkus semuanya menjadi file siap online (`npm run build`).

## 1.2 Komponen pertama

Kode: `contoh/01-halo.jsx`

```jsx
const buku = { judul: "Laskar Pelangi", penulis: "Andrea Hirata", tahun: 2005, stok: 3 };

export default function Halo() {
  const umur = 2026 - buku.tahun;
  return (
    <article>
      <h1>{buku.judul}</h1>
      <p>
        {buku.penulis} · terbit {umur} tahun lalu
      </p>
      <p>Stok: {buku.stok > 0 ? buku.stok : "habis"}</p>
    </article>
  );
}
```

### Hasilnya

```
# Laskar Pelangi
Andrea Hirata · terbit 21 tahun lalu
Stok: 3
```

(Bagian "Hasilnya" di kelas ini adalah teks dari komponen yang benar-benar dirender. `#` menandai heading,
`[...]` tombol atau input. Lihat tampilan aslinya di galeri.)

| Kode | Arti |
|---|---|
| `function Halo() { return (...) }` | **Komponen**: fungsi yang mengembalikan tampilan. Namanya **wajib** diawali huruf besar. |
| `<article>...</article>` di dalam JavaScript | **JSX**: cara menulis tampilan yang mirip HTML. Vite mengubahnya menjadi pemanggilan fungsi biasa. |
| `{ ... }` di dalam JSX | Masukkan **ekspresi** JavaScript: variabel, perhitungan, ternary, pemanggilan fungsi |
| `export default` | Supaya komponen bisa di-import file lain (dan muncul di galeri) |

Di dalam `{ }` hanya boleh **ekspresi** (sesuatu yang menghasilkan nilai). `if`, `for`, dan deklarasi
`const` tidak bisa. Itu sebabnya perhitungan `umur` ditulis di atas `return`, dan pilihan "stok atau
habis" memakai ternary.

## 1.3 Bagaimana komponen sampai ke layar

Di proyek Vite, `index.html` hanya punya `<div id="root"></div>`, lalu `src/main.jsx`:

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

`createRoot(...).render(<App />)` adalah satu-satunya tempat React menyentuh DOM secara langsung. Sejak
itu, semua yang tampil adalah hasil fungsi komponen. `StrictMode` menjalankan pemeriksaan tambahan saat
pengembangan (misalnya menjalankan beberapa hal dua kali untuk menemukan bug). Tidak berpengaruh saat online.

## 1.4 JSX bukan HTML

Kode: `contoh/02-aturan-jsx.jsx`

```jsx
export default function AturanJsx() {
  const merah = { color: "crimson", fontWeight: "bold" };
  return (
    <>
      <label htmlFor="cari" className="label-kecil">
        Cari buku
      </label>
      <input id="cari" type="search" placeholder="judul atau penulis" />
      <img src="/sampul.jpg" alt="Sampul Laskar Pelangi" width={80} />
      <p style={merah}>Denda dihitung per hari.</p>
      {/* komentar di dalam JSX ditulis seperti ini */}
    </>
  );
}
```

| HTML | JSX | Kenapa |
|---|---|---|
| `class="..."` | `className="..."` | `class` adalah kata kunci JavaScript |
| `for="..."` | `htmlFor="..."` | `for` juga kata kunci |
| `style="color: red"` | `style={{ color: "red" }}` | Objek JavaScript. Nama properti *camelCase*: `fontWeight`. |
| `<img>`, `<input>`, `<br>` | `<img />`, `<input />`, `<br />` | Semua elemen harus ditutup |
| `onclick="..."` | `onClick={fungsi}` | *camelCase*, dan isinya fungsi, bukan teks (bab 3) |
| `width="80"` | `width={80}` atau `width="80"` | Angka boleh lewat `{ }` |
| `<!-- komentar -->` | `{/* komentar */}` | |
| beberapa elemen sejajar | dibungkus satu induk, atau `<>...</>` | Fungsi hanya bisa mengembalikan **satu** nilai |

`<>...</>` disebut *Fragment*: pembungkus yang tidak menghasilkan elemen apa pun di DOM.

Ekstensi VS Code yang membantu: **ES7+ React snippets** dan pengaturan Emmet untuk `javascriptreact`. Pasang
juga **React Developer Tools** di Chrome untuk melihat komponen di DevTools.

## Kesalahan umum

- Nama komponen huruf kecil (`function halo()`): React menganggapnya tag HTML yang tidak dikenal.
- `class` alih-alih `className` (React memberi peringatan di Console).
- Dua elemen di tingkat atas tanpa pembungkus: error "Adjacent JSX elements must be wrapped".
- `{if (...) ...}` di dalam JSX. Pakai ternary atau hitung di atas `return`.
- `style="color: red"`: harus objek.
- Lupa `export default`.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.jsx`). Jalankan dari folder `kelas-react`:

```bash
npm run uji -- bab-01-react-dan-jsx/latihan/
```

Untuk melihat komponenmu di browser, jalankan `npm run dev` lalu pilih filenya di galeri. Kerjakan sampai semua uji lulus. Jangan ubah file `.test.jsx`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Ketik ulang dan rusak

File: [`latihan/00-pemanasan.jsx`](latihan/00-pemanasan.jsx)

Ketik ulang `contoh/01-halo.jsx` di file ini (dengan `export default`) dan lihat di galeri. Lalu coba satu per satu: ganti nama fungsi menjadi huruf kecil, hapus `<article>` sehingga ada dua elemen di tingkat atas, dan tulis `class` alih-alih `className`. Catat pesan error masing-masing di `jawaban.md`.

**Selesai kalau:**
- [ ] Tahu pesan error untuk ketiga kesalahan itu.

### Level 1: Kartu buku

File: [`latihan/01-kartu-buku.jsx`](latihan/01-kartu-buku.jsx), [`latihan/01-kartu-buku.test.jsx`](latihan/01-kartu-buku.test.jsx)

Lengkapi komponen supaya menampilkan data `buku` di file itu: heading `Bumi Manusia`, paragraf `Pramoedya Ananta Toer · 1980`, dan paragraf `Kategori: fiksi`. Semua teks diambil dari objek `buku`, tidak diketik langsung. Bungkus dengan `<article>`.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Profil dengan perhitungan

File: [`latihan/02-profil.jsx`](latihan/02-profil.jsx), [`latihan/02-profil.test.jsx`](latihan/02-profil.test.jsx)

Dari objek `mahasiswa`, tampilkan: heading berisi nama dalam huruf besar; paragraf `Semester 7 · Informatika`; paragraf `Lulus tahun 2027` (hitung dari `angkatan` + 4, bukan diketik); paragraf `Status: aktif` kalau `aktif` bernilai `true`, `Status: cuti` kalau `false`; dan paragraf `Keahlian: HTML, CSS, JavaScript` (gabungkan array dengan `join`).

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Pindahkan HTML ke JSX

File: [`latihan/03-pindah-html.jsx`](latihan/03-pindah-html.jsx), [`latihan/03-pindah-html.test.jsx`](latihan/03-pindah-html.test.jsx)

File ini berisi HTML form pinjam dari Kelas HTML yang ditempel apa adanya ke dalam `return`, sehingga error. Perbaiki **semua** bagian yang bukan JSX sah, tanpa mengubah isinya: label harus tetap terhubung ke inputnya, gambar tetap punya alt, gaya peringatan tetap berwarna merah tua (`darkred`), dan tombol tetap bertipe submit. Cari sendiri ada berapa kesalahan sebelum memperbaikinya.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- Komponen = fungsi berhuruf besar yang mengembalikan JSX.
- `{ }` untuk ekspresi JavaScript di dalam JSX.
- JSX: `className`, `htmlFor`, `style={{...}}`, semua tag ditutup, satu induk.

Berikutnya: [Bab 2. Komponen dan props](../bab-02-komponen-dan-props/materi.md)
