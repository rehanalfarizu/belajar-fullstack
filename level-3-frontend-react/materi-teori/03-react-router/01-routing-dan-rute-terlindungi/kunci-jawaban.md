# Kunci Jawaban: React Router

Perilaku rute, parameter, query string, layout, dan rute terlindungi sudah dicek dengan React
Router 7 di browser.

---

## Soal 1

- `<a href>`: browser **memuat ulang seluruh halaman** dari server. JavaScript diunduh dan
  dijalankan ulang, dan semua state (termasuk keranjang di `useState`) hilang.
- `<Link>`: hanya URL dan komponen yang berganti, tanpa memuat ulang. State di komponen yang
  tetap tampil (misalnya di `App` atau Context) tetap ada.

## Soal 2

```jsx
<Routes>
  <Route path="/" element={<Beranda />} />
  <Route path="/artikel" element={<DaftarArtikel />} />
  <Route path="/artikel/:slug" element={<DetailArtikel />} />
  <Route path="/tentang" element={<Tentang />} />
  <Route path="*" element={<HalamanTidakDitemukan />} />
</Routes>
```

## Soal 3

`id` dari `useParams` adalah teks `"7"`, sedangkan `p.id` angka 7. `"7" === 7` salah, jadi `find`
mengembalikan `undefined`, dan `pesanan.id` error.

Dua perbaikan:

1. Ubah ke angka: `p.id === Number(id)`.
2. Tangani pesanan yang tidak ditemukan: `if (!pesanan) return <p>Pesanan tidak ditemukan</p>;`.

## Soal 4

a. **URL** (`?cari=kopi`)
b. **State**
c. **URL** (`?halaman=3`)
d. **State** (dan jangan pernah ke URL)
e. **URL** (`/artikel/:id` atau `:slug`)

Aturan praktis: kalau pengguna ingin bisa menyimpan, membagikan, atau kembali ke tampilan itu
dengan tombol Back, simpan di URL.

## Soal 5

Buat komponen layout yang berisi bagian bersama dan `<Outlet />`, lalu jadikan rute induk:

```jsx
function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

<Routes>
  <Route element={<Layout />}>
    <Route path="/" element={<Beranda />} />
    <Route path="/produk" element={<DaftarProduk />} />
    {/* ...halaman lainnya, tanpa Navbar dan Footer di dalamnya */}
  </Route>
</Routes>
```

## Soal 6

a.

```jsx
function HanyaAdmin() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.peran !== "admin") return <Navigate to="/" replace />;
  return <Outlet />;
}
```

b. **Tidak benar.** Perlindungan di React hanya menyembunyikan tampilan. Siapa pun bisa
   mengirim `DELETE /api/produk/3` langsung dengan curl, Postman, atau console browser, tanpa
   membuka halaman admin. Backend **wajib** mengecek token dan peran admin (middleware
   `wajibLogin` + `wajibPeran("admin")`).

## Soal 7

Saat mengalihkan ke login, simpan alamat asal di `state`:

```jsx
<Navigate to="/login" replace state={{ dari: lokasi.pathname }} />
```

Setelah login berhasil di halaman login:

```jsx
const lokasi = useLocation();
navigate(lokasi.state?.dari ?? "/", { replace: true });
```

`replace: true` membuat tombol Back tidak kembali ke halaman login.

## Soal 8

Saat alamat dibuka langsung, browser meminta file `/produk/3` ke server hosting. Server tidak punya
file itu (hanya ada `index.html` dan file JavaScript), jadi membalas 404 sebelum React sempat
berjalan. Saat diklik dari beranda, React Router yang mengganti URL tanpa meminta ke server, jadi
tidak ada masalah.

Solusinya: atur hosting supaya semua alamat yang tidak cocok dengan file mengembalikan
`index.html` (*rewrite* atau *fallback*), lalu React Router yang menampilkan halaman yang tepat.
