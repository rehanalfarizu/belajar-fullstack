# React Router: Banyak Halaman dalam Satu Aplikasi

> Waktu baca: 25 menit. Pasang dengan `npm install react-router-dom`. Contoh dicek dengan React
> Router 7 (cara penulisannya sama dengan versi 6 yang dipakai latihan di repo).
>
> Prasyarat: [state dan event](../../02-react-hooks/01-state-dan-event/teori.md).

## Kenapa ini penting

Aplikasi React biasanya hanya punya **satu** file HTML. Tapi pengguna tetap ingin URL berbeda
untuk halaman berbeda: `/produk`, `/produk/3`, `/login`, `/dashboard`. Mereka ingin tombol Back
di browser berfungsi, dan link bisa dibagikan.

React Router menyelesaikan ini: ia membaca URL, lalu menampilkan komponen yang sesuai **tanpa
memuat ulang halaman**. Aplikasi seperti ini disebut *Single Page Application* (SPA).

## Memasang router

```jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/produk" element={<DaftarProduk />} />
        <Route path="/produk/:id" element={<DetailProduk />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<p>Halaman tidak ditemukan</p>} />
      </Routes>
    </BrowserRouter>
  );
}
```

- `<Route path element>`: kalau URL cocok dengan `path`, tampilkan `element`.
- `path="*"` cocok dengan apa pun yang tidak cocok dengan rute lain: halaman 404.

## Berpindah halaman: `Link`, bukan `<a>`

```jsx
import { Link, NavLink } from "react-router-dom";

<Link to="/produk">Lihat produk</Link>
<NavLink to="/produk">Produk</NavLink> {/* otomatis diberi class "active" kalau sedang aktif */}
```

`<a href="/produk">` membuat browser **memuat ulang seluruh halaman**: semua state hilang, dan
JavaScript diunduh ulang. `<Link>` hanya mengganti URL dan komponen yang ditampilkan.

Untuk berpindah dari kode (misalnya setelah login berhasil), pakai `useNavigate`:

```jsx
const navigate = useNavigate();
navigate("/dashboard");
navigate("/login", { replace: true }); // mengganti riwayat, tombol Back tidak kembali ke sini
```

## Parameter di URL: `useParams`

```jsx
import { useParams } from "react-router-dom";

function DetailProduk() {
  const { id } = useParams();             // dari "/produk/:id"
  const produk = daftar.find((p) => p.id === Number(id));
  if (!produk) return <p>Produk tidak ditemukan</p>;
  return <h1>{produk.nama}</h1>;
}
```

Sama seperti `req.params` di Express, nilai dari URL selalu **teks**. Dicek langsung: membuka
`/produk/3` memberi `id` bertipe `string`. Ubah dengan `Number(id)` sebelum dibandingkan dengan
id angka. Tangani juga id yang tidak ada (`/produk/99`).

Dalam aplikasi nyata, `DetailProduk` biasanya mengambil data dari API dengan pola useEffect dan
empat keadaan, dengan `id` sebagai dependensi.

## Query string: `useSearchParams`

Untuk filter, pencarian, dan halaman yang ingin bisa dibagikan sebagai link:

```jsx
import { useSearchParams } from "react-router-dom";

function DaftarProduk() {
  const [params, setParams] = useSearchParams();
  const kategori = params.get("kategori"); // null kalau tidak ada

  const tampil = kategori ? produk.filter((p) => p.kategori === kategori) : produk;

  return (
    <>
      <button onClick={() => setParams({ kategori: "kopi" })}>Kopi saja</button>
      {/* ... */}
    </>
  );
}
```

Mengklik tombol mengubah URL menjadi `/produk?kategori=kopi`. Kalau halaman dibuka ulang atau
link-nya dibagikan, filternya tetap ada. Filter yang disimpan di `useState` biasa akan hilang.

## Layout bersama: rute bersarang dan `Outlet`

Navbar dan footer biasanya sama di semua halaman. Daripada menulisnya di setiap halaman:

```jsx
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet /> {/* di sini halaman anak ditampilkan */}
      </main>
      <Footer />
    </>
  );
}

<Routes>
  <Route element={<Layout />}>
    <Route path="/" element={<Beranda />} />
    <Route path="/produk" element={<DaftarProduk />} />
  </Route>
</Routes>
```

Rute induk tanpa `path` hanya menyediakan pembungkus. `<Outlet />` adalah "lubang" tempat rute
anak yang cocok ditampilkan.

## Rute terlindungi: hanya untuk yang sudah login

```jsx
import { Navigate, Outlet, useLocation } from "react-router-dom";

function RuteTerlindungi() {
  const { user } = useAuth(); // dari Context, topik berikutnya
  const lokasi = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ dari: lokasi.pathname }} />;
  }
  return <Outlet />;
}

<Route element={<RuteTerlindungi />}>
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/pesanan-saya" element={<PesananSaya />} />
</Route>
```

Hasil percobaan: membuka `/dashboard` tanpa login langsung dialihkan ke `/login`. Setelah login,
halaman login membaca `state.dari` dan mengembalikan pengguna ke `/dashboard`.

**Penting:** rute terlindungi hanya **menyembunyikan tampilan**. Siapa pun tetap bisa memanggil
API secara langsung. Keamanan sesungguhnya ada di **backend**: middleware `wajibLogin` dan
pengecekan kepemilikan dari Fase 3. Frontend memeriksa demi kenyamanan; backend memeriksa demi
keamanan.

## Satu hal tentang deploy

Saat pengguna membuka `https://aplikasimu.id/produk/3` langsung (bukan lewat klik), browser meminta
file `/produk/3` ke server, yang sebenarnya tidak ada. Hosting harus diatur supaya semua alamat
mengembalikan `index.html`, lalu React Router yang mengurus sisanya. Di Vercel dan Netlify ini
cukup dengan satu file konfigurasi; dibahas di topik deployment Fase 5.

## Kesalahan umum

- **`<a href>`** untuk navigasi internal, sehingga state hilang setiap pindah halaman.
- **Membandingkan `useParams` langsung dengan angka.**
- **Lupa rute `*`** untuk alamat yang tidak ada.
- **Filter di `useState`** padahal seharusnya bisa dibagikan lewat URL.
- **Menganggap rute terlindungi sebagai keamanan.**
- **Menulis navbar di setiap halaman** alih-alih layout dengan `Outlet`.

## Ringkasan

- `BrowserRouter` → `Routes` → `Route path element`; `path="*"` untuk 404.
- `Link`/`NavLink` untuk berpindah tanpa muat ulang; `useNavigate` dari kode.
- `useParams` untuk `/produk/:id` (teks!); `useSearchParams` untuk `?kategori=...`.
- Layout dengan rute induk dan `<Outlet />`.
- Rute terlindungi dengan `<Navigate>`; keamanan sebenarnya di backend.

## Lanjut

- Praktikum: [routing dasar](../../../materi-praktikum/03-latihan-router/soal/01-routing-dasar.md),
  [nested routes](../../../materi-praktikum/03-latihan-router/soal/02-nested-routes.md),
  [search params](../../../materi-praktikum/03-latihan-router/soal/03-search-params.md), dan
  [protected routes](../../../materi-praktikum/03-latihan-router/soal/04-protected-routes.md).
- Topik berikutnya: [Context dan berbagi state](../../04-state-management/01-context-dan-berbagi-state/teori.md).
