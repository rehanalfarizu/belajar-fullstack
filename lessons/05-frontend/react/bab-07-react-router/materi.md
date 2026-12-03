# Bab 7. React Router

> Prasyarat: [Bab 6](../bab-06-effect-dan-fetch/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Aplikasi React biasanya hanya punya satu file HTML. "Pindah halaman" sebenarnya adalah mengganti komponen
yang tampil sesuai alamat di browser, tanpa memuat ulang. Ini disebut **SPA** (*single-page application*).
Paket `react-router` menghubungkan alamat dengan komponen.

## 7.1 Memasang router

Di aplikasi sungguhan, `src/main.jsx`:

```jsx
import { BrowserRouter } from "react-router";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
```

`BrowserRouter` membaca dan mengubah alamat browser. Untuk uji dan galeri, dipakai `MemoryRouter`: sama
persis, tapi alamatnya disimpan di memori.

## 7.2 Rute, tautan, dan parameter

Kode: `contoh/01-aplikasi.jsx`

```jsx
import { MemoryRouter, Routes, Route, Link, NavLink, Outlet, useParams, useNavigate } from "react-router";
import { BUKU } from "./buku.js";

function TataLetak() {
  return (
    <>
      <nav>
        <NavLink to="/">Beranda</NavLink> | <NavLink to="/buku">Katalog</NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  );
}

function Beranda() {
  return <h1>Perpustakaan Amikom</h1>;
}

function Katalog() {
  return (
    <>
      <h1>Katalog</h1>
      <ul>
        {BUKU.slice(0, 3).map((b) => (
          <li key={b.id}>
            <Link to={`/buku/${b.id}`}>{b.judul}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const buku = BUKU.find((b) => b.id === Number(id));
  if (!buku) return <p>Buku tidak ditemukan.</p>;
  return (
    <>
      <h1>{buku.judul}</h1>
      <p>{buku.penulis}</p>
      <button onClick={() => navigate("/buku")}>Kembali ke katalog</button>
    </>
  );
}

function TidakAda() {
  return <h1>Halaman tidak ditemukan</h1>;
}

export function Rute() {
  return (
    <Routes>
      <Route element={<TataLetak />}>
        <Route index element={<Beranda />} />
        <Route path="buku" element={<Katalog />} />
        <Route path="buku/:id" element={<Detail />} />
        <Route path="*" element={<TidakAda />} />
      </Route>
    </Routes>
  );
}

// Di galeri dipakai MemoryRouter. Di aplikasi sungguhan: BrowserRouter di main.jsx.
export default function Aplikasi() {
  return (
    <MemoryRouter>
      <Rute />
    </MemoryRouter>
  );
}
```

### Hasilnya

```
— Alamat / —
_Beranda_ | _Katalog_
# Perpustakaan Amikom

— Klik Katalog → /buku —
_Beranda_ | _Katalog_
# Katalog
• _Laskar Pelangi_
• _Sang Pemimpi_
• _Bumi Manusia_

— Klik Sang Pemimpi → /buku/2 —
_Beranda_ | _Katalog_
# Sang Pemimpi
Andrea Hirata
[Kembali ke katalog]

— Klik Kembali —
_Beranda_ | _Katalog_
# Katalog
• _Laskar Pelangi_
• _Sang Pemimpi_
• _Bumi Manusia_
```

| Kode | Arti |
|---|---|
| `<Routes>` + `<Route path element>` | Daftar rute. Yang cocok dengan alamat dirender. |
| `path="buku/:id"` | `:id` = parameter. Dibaca dengan `useParams()`, **selalu teks**. |
| `index` | Rute untuk alamat induk itu sendiri (`/`) |
| `path="*"` | Semua alamat yang tidak cocok: halaman 404 |
| `<Route element={<TataLetak />}>` berisi rute lain | **Rute bertingkat**. Anak dirender di tempat `<Outlet />`. |
| `<Link to>` | Seperti `<a>`, tapi pindah tanpa memuat ulang halaman |
| `<NavLink>` | `Link` yang otomatis diberi `aria-current="page"` dan kelas `active` saat alamatnya aktif |
| `useNavigate()` | Pindah dari kode, misalnya setelah form berhasil dikirim |

Jangan memakai `<a href="/buku">` untuk pindah di dalam aplikasi: browser memuat ulang semuanya, dan semua
state hilang.

## 7.3 Query di alamat: `useSearchParams`

Filter dan pencarian sebaiknya disimpan di alamat (`/buku?cari=andrea&kategori=fiksi`), supaya bisa
dibagikan, di-*bookmark*, dan tombol Back bekerja:

```jsx
const [params, setParams] = useSearchParams();
const cari = params.get("cari") ?? "";

<input value={cari} onChange={(e) => setParams({ cari: e.target.value })} />
```

`setParams` mengganti query di alamat, dan komponen dirender ulang dengan nilai baru. Alamat menjadi
"state" yang bisa dilihat pengguna.

## 7.4 Satu catatan saat online

Dengan `BrowserRouter`, membuka langsung `https://situsmu.com/buku/3` meminta server file `/buku/3` yang
tidak ada. Server harus diatur untuk selalu mengirim `index.html` (*SPA fallback*). Vite melakukannya saat
pengembangan. Untuk hosting, dibahas di Kelas Fullstack.

## Kesalahan umum

- `<a href>` untuk tautan internal.
- `useParams().id === 3`: parameter selalu teks.
- Lupa `<Outlet />` di tata letak: halaman anak tidak tampil.
- Hook router (`useParams`, `useNavigate`) di komponen yang tidak berada di dalam router: error
  "useNavigate() may be used only in the context of a <Router>".
- Menyimpan filter di state biasa, sehingga hilang saat halaman di-refresh.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.jsx`). Jalankan dari folder `lessons/05-frontend/react`:

```bash
npm run uji -- bab-07-react-router/latihan/
```

Untuk melihat komponenmu di browser, jalankan `npm run dev` lalu pilih filenya di galeri. Kerjakan sampai semua uji lulus. Jangan ubah file `.test.jsx`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Tambah halaman

File: [`latihan/00-pemanasan.jsx`](latihan/00-pemanasan.jsx)

Salin `contoh/01-aplikasi.jsx` ke sini dan tambahkan halaman `/tentang` beserta tautannya di navigasi. Ganti satu `<Link>` dengan `<a href>` dan perhatikan apa yang terjadi di tab Network saat diklik (buka lewat galeri).

**Selesai kalau:**
- [ ] Bisa menjelaskan beda `Link` dan `<a href>`.

### Level 1: Navigasi dengan penanda aktif

File: [`latihan/01-navigasi.jsx`](latihan/01-navigasi.jsx), [`latihan/01-navigasi.test.jsx`](latihan/01-navigasi.test.jsx)

Export `Rute()` (tanpa router di dalamnya) dengan tata letak: `<nav aria-label="Utama">` berisi `NavLink` `Beranda` (`/`), `Katalog` (`/buku`), `Tentang` (`/tentang`), lalu `<main>` dengan `Outlet`. Halaman: `/` → heading `Beranda`; `/buku` → heading `Katalog`; `/tentang` → heading `Tentang kami`; alamat lain → heading `Halaman tidak ditemukan` dan tautan `Kembali ke beranda`. Pastikan `Beranda` **tidak** ikut aktif di `/buku` (cari prop `end`). Default export membungkus dengan `MemoryRouter`.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Katalog dan detail

File: [`latihan/02-detail.jsx`](latihan/02-detail.jsx), [`latihan/02-detail.test.jsx`](latihan/02-detail.test.jsx), [`latihan/buku.js`](latihan/buku.js)

Export `Rute()`: `/buku` menampilkan heading `Katalog` dan daftar semua judul sebagai tautan ke `/buku/:id`; `/buku/:id` menampilkan heading judul, paragraf `penulis · tahun`, dan tautan `← Katalog`. Id yang bukan angka atau tidak ada → heading `Buku tidak ditemukan` dan tautan `← Katalog`. Judul tab (`document.title`) di halaman detail adalah `<judul> · Perpustakaan`.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Filter di alamat

File: [`latihan/03-filter-url.jsx`](latihan/03-filter-url.jsx), [`latihan/03-filter-url.test.jsx`](latihan/03-filter-url.test.jsx), [`latihan/buku.js`](latihan/buku.js)

Export `Katalog()` (tanpa router) dengan input `Cari` dan select `Kategori` (`Semua` = kosong) yang nilainya **disimpan di query alamat** (`?cari=...&kategori=...`) dengan `useSearchParams`, bukan `useState`. Parameter yang kosong tidak ditulis di alamat. Tampilkan `n buku` dan `<ul>` judul. Membuka `/buku?cari=andrea` langsung menampilkan hasil saringnya. Tombol `Hapus filter` muncul hanya kalau ada filter, dan mengosongkan alamat. Uji juga memeriksa tombol Back (riwayat) mengembalikan filter sebelumnya.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- `Routes`/`Route`, tata letak dengan `Outlet`, `*` untuk 404.
- `Link`/`NavLink` untuk tautan, `useNavigate` dari kode.
- `useParams` untuk `:id`, `useSearchParams` untuk filter di alamat.

Berikutnya: [Bab 8. State bersama: context dan reducer](../bab-08-context-dan-reducer/materi.md)
