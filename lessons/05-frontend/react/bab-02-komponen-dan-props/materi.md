# Bab 2. Komponen dan Props

> Prasyarat: [Bab 1](../bab-01-react-dan-jsx/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

## 2.1 Props: parameter untuk komponen

Kode: `contoh/01-props.jsx`

```jsx
function KartuBuku({ judul, penulis, stok = 0 }) {
  return (
    <article>
      <h2>{judul}</h2>
      <p>{penulis}</p>
      <p>{stok > 0 ? `Tersedia: ${stok}` : "Habis"}</p>
    </article>
  );
}

export default function Katalog() {
  return (
    <main>
      <h1>Katalog</h1>
      <KartuBuku judul="Laskar Pelangi" penulis="Andrea Hirata" stok={3} />
      <KartuBuku judul="Sang Pemimpi" penulis="Andrea Hirata" />
      <KartuBuku judul="Sapiens" penulis="Yuval Noah Harari" stok={2} />
    </main>
  );
}
```

### Hasilnya

```
# Katalog
## Laskar Pelangi
Andrea Hirata
Tersedia: 3
## Sang Pemimpi
Andrea Hirata
Habis
## Sapiens
Yuval Noah Harari
Tersedia: 2
```

| Kode | Arti |
|---|---|
| `<KartuBuku judul="..." stok={3} />` | Memakai komponen seperti tag HTML. Atributnya disebut **props**. |
| `function KartuBuku({ judul, penulis, stok = 0 })` | Semua props datang sebagai **satu objek**. *Destructuring* (Kelas JavaScript bab 7) mengambil isinya, lengkap dengan nilai bawaan. |
| `judul="..."` | Props teks |
| `stok={3}` | Props selain teks (angka, boolean, objek, array, fungsi) lewat `{ }`. `stok="3"` akan menjadi teks `"3"`. |

Props **hanya bisa dibaca**. Komponen tidak boleh mengubah props-nya sendiri (`stok = stok - 1` di dalam
`KartuBuku` adalah kesalahan). Data mengalir satu arah: dari induk ke anak.

## 2.2 `children`: isi di antara tag

Kode: `contoh/02-children.jsx`

```jsx
function Panel({ judul, children }) {
  return (
    <section style={{ border: "1px solid #ccc", padding: "0 1rem", marginBottom: "1rem" }}>
      <h2>{judul}</h2>
      {children}
    </section>
  );
}

export default function Beranda() {
  return (
    <>
      <Panel judul="Pengumuman">
        <p>Perpustakaan tutup 25 Desember.</p>
      </Panel>
      <Panel judul="Jam buka">
        <ul>
          <li>Senin–Jumat: 08.00–16.00</li>
          <li>Sabtu: 08.00–12.00</li>
        </ul>
      </Panel>
    </>
  );
}
```

### Hasilnya

```
## Pengumuman
Perpustakaan tutup 25 Desember.
## Jam buka
• Senin–Jumat: 08.00–16.00
• Sabtu: 08.00–12.00
```

Apa pun yang ditulis di antara `<Panel>` dan `</Panel>` masuk sebagai props bernama `children`. Dengan begitu
`Panel` bisa membungkus isi apa saja tanpa tahu isinya.

## 2.3 Memecah tampilan menjadi komponen

Cara berpikir React: lihat sebuah halaman, lalu kotak-kotakkan menjadi komponen.

```
┌ Halaman Katalog ────────────────────────────┐
│ ┌ Kepala ─────────────────────────────────┐ │
│ └─────────────────────────────────────────┘ │
│ ┌ FormCari ───────────────────────────────┐ │
│ └─────────────────────────────────────────┘ │
│ ┌ DaftarBuku ─────────────────────────────┐ │
│ │ ┌ KartuBuku ┐ ┌ KartuBuku ┐ ┌ KartuBuku ┐│ │
│ │ │ Lencana   │ │ Lencana   │ │ Lencana   ││ │
│ │ └───────────┘ └───────────┘ └───────────┘│ │
│ └─────────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

Kapan membuat komponen baru:

- Bagian yang **dipakai berulang** (`KartuBuku`, `Lencana`).
- Bagian yang **punya tugas sendiri** dan membuat komponen induknya terlalu panjang (lebih dari 100 baris
  adalah tanda).

Komponen kecil dan satu tugas lebih mudah dibaca, diuji, dan dipakai ulang.

## 2.4 Satu file, beberapa komponen

Satu file boleh berisi beberapa komponen. Biasanya satu `export default` (komponen utama) dan beberapa
*named export* untuk komponen yang dipakai file lain:

```jsx
export function Lencana({ stok }) { ... }          // import { Lencana } from "./lencana.jsx";
export default function KartuBuku(props) { ... }   // import KartuBuku from "./kartu.jsx";
```

## Kesalahan umum

- `stok="3"` alih-alih `stok={3}`, sehingga `stok > 0` membandingkan teks.
- Lupa destructuring: `function Kartu(judul)` menerima **objek props**, bukan judulnya.
- Mengubah props di dalam komponen.
- Satu komponen raksasa untuk seluruh halaman.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.jsx`). Jalankan dari folder `lessons/05-frontend/react`:

```bash
npm run uji -- bab-02-komponen-dan-props/latihan/
```

Untuk melihat komponenmu di browser, jalankan `npm run dev` lalu pilih filenya di galeri. Kerjakan sampai semua uji lulus. Jangan ubah file `.test.jsx`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Tambah kartu

File: [`latihan/00-pemanasan.jsx`](latihan/00-pemanasan.jsx)

Ketik ulang `contoh/01-props.jsx`. Tambahkan props `tahun` dan tampilkan. Coba kirim `stok="0"` (teks) dan jelaskan di `jawaban.md` kenapa hasilnya "Tersedia: 0".

**Selesai kalau:**
- [ ] Bisa menjelaskan beda `stok="0"` dan `stok={0}`.

### Level 1: Komponen Lencana

File: [`latihan/01-lencana.jsx`](latihan/01-lencana.jsx), [`latihan/01-lencana.test.jsx`](latihan/01-lencana.test.jsx)

Export komponen `Lencana({ stok })` (named export) yang merender `<span>`: kalau stok lebih dari 0, teks `Tersedia (3)` dan `className="lencana tersedia"`; kalau 0 atau tidak diberikan, teks `Habis` dan `className="lencana habis"`. `export default` sudah berisi contoh pemakaian untuk galeri.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Kartu buku dari objek

File: [`latihan/02-kartu.jsx`](latihan/02-kartu.jsx), [`latihan/02-kartu.test.jsx`](latihan/02-kartu.test.jsx)

Export `KartuBuku({ buku, tingkat = 2 })` yang menerima **satu objek** `buku` (`{ judul, penulis, tahun, stok }`) dan merender `<article>` berisi heading (level dari props `tingkat`: 2 → `<h2>`, 3 → `<h3>`), paragraf `penulis (tahun)`, dan `Lencana` dari Level 1. Default export menampilkan 3 kartu dari array `CONTOH` dengan memanggil `KartuBuku` tiga kali (tanpa `map`, itu bab 4).

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Kerangka halaman

File: [`latihan/03-kerangka.jsx`](latihan/03-kerangka.jsx), [`latihan/03-kerangka.test.jsx`](latihan/03-kerangka.test.jsx)

Export `Kerangka({ judul, samping, children })`: merender `<header>` berisi `<h1>` judul, `<main>` berisi `children`, dan `<aside>` berisi `samping` **hanya kalau** `samping` diberikan (kalau tidak, `<aside>` tidak ada sama sekali, bukan kosong). Juga `<footer>` berisi `© 2026 Perpustakaan Amikom`. Default export: halaman Katalog yang memakai `Kerangka` dengan `KartuBuku` dari Level 2 di dalamnya dan daftar jam buka sebagai `samping`.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- Props = parameter komponen, datang sebagai satu objek, hanya dibaca.
- `children` = isi di antara tag pembuka dan penutup.
- Pecah halaman menjadi komponen kecil yang punya satu tugas.

Berikutnya: [Bab 3. State dan event](../bab-03-state-dan-event/materi.md)
