# Soal Teori: React Router

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: SPA

Jelaskan apa bedanya mengklik `<a href="/produk">` dan `<Link to="/produk">` di aplikasi React.
Apa yang terjadi pada state keranjang di masing-masing kasus?

## Soal 2: Tulis rute

Tulis `<Routes>` untuk aplikasi blog dengan halaman:

- `/` beranda
- `/artikel` daftar artikel
- `/artikel/:slug` detail artikel
- `/tentang` tentang
- halaman 404 untuk alamat lain

## Soal 3: Parameter

```jsx
function DetailPesanan() {
  const { id } = useParams();
  const pesanan = daftarPesanan.find((p) => p.id === id);
  return <h1>Pesanan #{pesanan.id}</h1>;
}
```

`daftarPesanan` berisi id berupa angka. Membuka `/pesanan/7` menghasilkan error. Kenapa? Sebutkan
dua perbaikan yang diperlukan.

## Soal 4: State atau URL?

Untuk setiap data, simpan di `useState` biasa atau di URL (`useSearchParams`/`useParams`)?

a. Kata kunci pencarian produk yang ingin bisa dibagikan ke teman
b. Status buka/tutup menu dropdown
c. Halaman ke-3 dari daftar transaksi
d. Isi kolom password yang sedang diketik
e. ID artikel yang sedang dibaca

## Soal 5: Layout

Kamu menulis `<Navbar />` dan `<Footer />` di 8 komponen halaman. Jelaskan cara merapikannya dengan
rute bersarang dan `Outlet`, lalu tulis kodenya.

## Soal 6: Rute terlindungi

a. Tulis komponen `HanyaAdmin` yang mengalihkan ke `/` kalau `user.peran !== "admin"`.
b. Temanmu bilang: "Endpoint hapus produk di backend tidak perlu dicek admin lagi, karena halaman
   admin di React sudah dilindungi." Apakah dia benar? Jelaskan.

## Soal 7: Setelah login

Pengguna membuka `/pesanan-saya`, dialihkan ke `/login`, lalu login. Bagaimana caranya supaya
setelah login ia kembali ke `/pesanan-saya`, bukan ke beranda?

## Soal 8: 404 setelah deploy

Aplikasi berjalan baik di laptop. Setelah di-deploy, membuka `https://toko.id/produk/3` langsung
dari address bar menghasilkan halaman 404 dari hosting, padahal klik dari beranda berfungsi.
Kenapa?
