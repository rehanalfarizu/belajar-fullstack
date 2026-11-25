# Performa dan Keamanan Frontend

> Waktu baca: 20 menit. Prasyarat: semua topik React sebelumnya. Dibaca di akhir Fase 4 atau saat
> merapikan proyek portofolio.

## Kenapa ini penting

Aplikasi yang lambat di HP murah dan aplikasi yang membocorkan kunci API sama-sama memberi kesan
buruk saat pewawancara membuka proyekmu. Kabar baiknya, sebagian besar masalah frontend datang
dari beberapa kebiasaan yang mudah dihindari.

## Keamanan

### 1. Jangan matikan perlindungan XSS bawaan React

React menampilkan isi `{}` sebagai teks, jadi aman dari XSS (lihat topik komponen). Satu-satunya
cara mematikannya adalah `dangerouslySetInnerHTML`:

```jsx
<div dangerouslySetInnerHTML={{ __html: komentarPengguna }} /> // berbahaya
```

Namanya memang sengaja menakutkan. Jangan pakai untuk input pengguna. Kalau benar-benar perlu
menampilkan HTML dari pengguna (misalnya artikel dari editor teks), bersihkan dulu dengan library
khusus seperti DOMPurify.

Celah serupa: `href` dari input pengguna, misalnya tautan "website saya" di profil. Isi seperti
`javascript:...` bisa menjalankan kode saat diklik. React 19 sudah memblokirnya (dicoba langsung:
React mengganti tautannya dan menampilkan `React has blocked a javascript: URL as a security
precaution`), tapi versi React yang lebih lama dan kode di luar React (misalnya
`window.location = url`) tidak. Tetap periksa URL diawali `https://` atau `http://` sebelum
dipakai.

### 2. Tidak ada rahasia di frontend

Semua kode frontend **dikirim ke browser pengguna** dan bisa dibaca siapa saja lewat DevTools.
Variabel lingkungan di Vite (`import.meta.env.VITE_...`) ikut masuk ke file JavaScript hasil build.

| Boleh di frontend | Tidak boleh di frontend |
|---|---|
| Alamat API publik (`VITE_API_URL`) | Password database |
| Kunci publik yang memang dirancang untuk browser (misalnya kunci peta yang dibatasi domain) | `JWT_SECRET` |
| | Kunci API berbayar (payment gateway secret, kunci AI) |

Kalau frontend perlu memanggil layanan berbayar, panggil lewat backend-mu, dan simpan kuncinya di
backend.

### 3. Menyimpan token login

| Tempat | Kelebihan | Risiko |
|---|---|---|
| `localStorage` | Mudah, bertahan setelah dimuat ulang | Bisa dibaca script apa pun di halaman, jadi kalau ada celah XSS, token tercuri |
| Cookie `httpOnly` | Tidak bisa dibaca JavaScript sama sekali | Perlu pengaturan cookie dan CORS di backend, dan perlindungan CSRF |

Untuk proyek belajar, `localStorage` masih umum dipakai, asal kamu bisa menjelaskan risikonya di
interview. Detail cookie `httpOnly` dan CORS ada di
[Level 4: CORS dan cookie](../../../../level-4-fullstack-integrasi/materi-teori/02-cors-cookies/README.md).

### 4. Frontend memeriksa demi kenyamanan, backend demi keamanan

Menyembunyikan tombol hapus untuk non-admin, rute terlindungi, validasi form: semua itu kenyamanan.
Setiap aturan tetap harus dicek ulang di backend.

## Performa

### 1. Pahami kapan komponen digambar ulang

Komponen digambar ulang saat **state-nya berubah**, saat **induknya digambar ulang**, atau saat
**context yang dipakainya berubah**. Render ulang biasanya cepat dan tidak perlu ditakuti. Yang
membuat lambat adalah render ulang **komponen berat** (daftar ribuan baris, grafik) terlalu sering.

Kebiasaan yang membantu tanpa alat tambahan:

- **Letakkan state sedekat mungkin** dengan pemakainya. State kolom pencarian di halaman produk
  jangan disimpan di `App`, supaya mengetik tidak menggambar ulang seluruh aplikasi.
- **Pisahkan context** per kebutuhan (topik Context).
- **`key` yang stabil** di daftar, bukan index.

`React.memo`, `useMemo`, dan `useCallback` adalah alat untuk kasus yang **sudah terbukti lambat**,
diukur dengan tab Profiler di React DevTools. Jangan dipasang di mana-mana sejak awal.

### 2. Daftar panjang

Menampilkan 5.000 baris sekaligus membuat halaman berat. Pakai paginasi dari API (`?halaman=2`),
tombol "muat lagi", atau *virtualization* (hanya baris yang terlihat yang digambar) untuk daftar
yang sangat panjang.

### 3. Ukuran unduhan

- **Gambar** sering menjadi file terbesar. Kecilkan ukurannya, pakai format modern (WebP/AVIF),
  `loading="lazy"`, dan `width`/`height` (topik media HTML).
- **Library**: periksa sebelum memasang. Memasang library besar hanya untuk satu fungsi kecil
  membuat semua pengguna mengunduh lebih banyak.
- **Pecah per halaman** dengan `React.lazy` dan `import()`, sehingga halaman admin tidak ikut
  diunduh oleh pelanggan biasa.

### 4. Ukur dengan alat yang tepat

- **Lighthouse** (tab di Chrome DevTools): skor performa, aksesibilitas, dan SEO, beserta saran
  perbaikan.
- **Tab Network**: ukuran dan jumlah file yang diunduh.
- **React DevTools Profiler**: komponen mana yang paling sering dan paling lama digambar ulang.

Jalankan Lighthouse untuk proyek portofoliomu sebelum melamar. Skor dan perbaikannya bisa menjadi
bahan cerita interview.

## Daftar periksa frontend

- [ ] Tidak ada `dangerouslySetInnerHTML` untuk input pengguna.
- [ ] Tidak ada rahasia di kode atau `.env` frontend.
- [ ] Bisa menjelaskan di mana token disimpan dan risikonya.
- [ ] Setiap aturan akses juga dicek di backend.
- [ ] State diletakkan dekat pemakainya; daftar memakai `key` dari `id`.
- [ ] Daftar panjang memakai paginasi.
- [ ] Gambar dikompres dan memakai `loading="lazy"`.
- [ ] Skor Lighthouse dicek, dan masalah utamanya diperbaiki.

## Ringkasan

- Keamanan: jangan pakai `dangerouslySetInnerHTML` untuk input pengguna; tidak ada rahasia di
  frontend; pahami risiko tempat menyimpan token; backend tetap memeriksa semuanya.
- Performa: state dekat pemakainya, context terpisah, paginasi, gambar kecil, ukur dengan
  Lighthouse dan Profiler sebelum memakai `memo`.

## Lanjut

- Referensi lengkap: [frontend performance & security](../README.md).
- Fase 5: [integrasi fullstack](../../../../level-4-fullstack-integrasi/README.md).
