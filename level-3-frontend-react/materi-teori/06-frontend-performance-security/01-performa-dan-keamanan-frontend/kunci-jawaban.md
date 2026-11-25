# Kunci Jawaban: Performa dan Keamanan Frontend

Perilaku `{}`, `dangerouslySetInnerHTML`, dan pemblokiran `javascript:` sudah dicek dengan React 19
di browser.

---

## Soal 1

- `<p>{komentar}</p>`: tampil sebagai **teks** apa adanya. Tidak ada kode yang dijalankan.
- `dangerouslySetInnerHTML`: dibaca sebagai HTML, gambar gagal dimuat, dan kode di `onerror`
  **dijalankan** (XSS). Dicoba langsung: kode itu berhasil mengubah variabel di halaman.

## Soal 2

**Tidak aman.** Semua variabel `VITE_...` dimasukkan ke file JavaScript hasil build, dan file itu
dikirim ke browser setiap pengunjung. Siapa pun bisa menemukan kuncinya lewat DevTools, lalu
memakai akun pembayaranmu. `.env` yang tidak masuk Git hanya melindungi dari kebocoran lewat
repo, bukan dari kebocoran lewat aplikasi yang sudah di-deploy.

Cara yang benar: simpan kunci rahasia di **backend**. Frontend memanggil endpoint backend
(misalnya `POST /api/pembayaran`), dan backend yang berbicara ke layanan pembayaran memakai kunci
itu. Segera ganti kunci yang sempat terpasang di frontend.

## Soal 3

- `localStorage`: bisa dibaca oleh JavaScript apa pun di halaman. Kalau ada celah XSS (dari kode
  sendiri atau library pihak ketiga), penyerang bisa mencuri token dan memakainya dari mana saja.
- Cookie `httpOnly`: tidak bisa dibaca JavaScript, jadi XSS tidak bisa mencurinya langsung. Tapi
  perlu pengaturan cookie dan CORS di backend, serta perlindungan CSRF.

Contoh jawaban jujur:

> Saya memakai localStorage karena lebih sederhana untuk proyek pertama saya. Saya tahu risikonya:
> kalau ada XSS, token bisa dicuri. Karena itu saya tidak memakai dangerouslySetInnerHTML, token
> saya beri masa berlaku pendek, dan untuk aplikasi production saya akan memindahkannya ke cookie
> httpOnly.

## Soal 4

Setiap huruf mengubah state di `App`, sehingga `App` dan **seluruh** isinya digambar ulang,
termasuk tabel 2.000 baris, walaupun tabelnya tidak berubah.

Perbaikan:

1. **Pindahkan state pencarian** ke komponen terendah yang membutuhkannya (misalnya halaman
   produk), supaya mengetik tidak menggambar ulang bagian lain.
2. **Kurangi yang digambar**: paginasi atau virtualization untuk tabel.
3. (Setelah diukur dan terbukti) bungkus tabel dengan `React.memo` supaya tidak digambar ulang
   kalau props-nya tidak berubah.

## Soal 5

Tidak perlu, dan bisa merugikan. `memo` dan `useCallback` sendiri punya biaya (perbandingan props,
penyimpanan), membuat kode lebih sulit dibaca, dan mudah salah (dependensi yang terlewat
menyebabkan nilai basi). Gunakan hanya setelah mengukur dengan React DevTools Profiler dan
menemukan komponen yang benar-benar lambat.

## Soal 6

Contoh (pilih tiga):

- Kompres gambar, pakai format WebP/AVIF, dan ukuran yang sesuai tampilan.
- `loading="lazy"` untuk gambar di bawah layar.
- Hindari library besar untuk fungsi kecil.
- Pecah kode per halaman dengan `React.lazy` dan `import()`.
- Paginasi data dari API, jangan mengambil semuanya sekaligus.

## Soal 7

a. Tab **Network** di Chrome DevTools (urutkan berdasarkan ukuran).
b. **Lighthouse** (tab di Chrome DevTools).
c. **Profiler** di React DevTools.
