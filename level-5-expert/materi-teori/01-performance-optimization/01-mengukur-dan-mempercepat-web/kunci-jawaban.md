# Kunci Jawaban: Mengukur dan Mempercepat Web

Percobaan INP (durasi interaksi), CLS (gambar dengan dan tanpa ukuran), dan code splitting dijalankan
di Chromium dan `vite build`. Batas metrik mengikuti definisi Core Web Vitals dari Google.

---

## Soal 1

a. INP · b. CLS · c. LCP

## Soal 2

LCP ≤ 2,5 detik, INP ≤ 200 ms, CLS ≤ 0,1.

## Soal 3

- Lighthouse di laptop adalah data lab. CPU HP murah jauh lebih lambat dalam menjalankan JavaScript,
  dan jaringannya lebih lambat.
- Pengalaman nyata bisa berbeda karena data yang lebih banyak, login, atau halaman lain yang tidak
  diuji.

Yang dilakukan: jalankan Lighthouse dengan mode mobile dan throttling, uji di HP sungguhan kalau ada,
dan kumpulkan data lapangan (misalnya dengan library `web-vitals`) untuk tahu halaman dan metrik mana
yang buruk bagi pengguna sungguhan.

## Soal 4

Contoh:

1. Kompres gambar hero dan ubah ke WebP/AVIF, dengan ukuran sesuai layar (`srcset`).
2. Hapus `loading="lazy"` dari gambar hero (karena langsung terlihat), dan tambahkan
   `fetchpriority="high"`.
3. Kirim HTML yang sudah berisi konten utama (SSR/SSG), atau tampilkan bagian statis halaman tanpa
   menunggu API.

Bonus: beri `width` dan `height` supaya tidak menambah CLS.

## Soal 5

Setiap ketikan menjalankan filter ±250 ms di main thread. Selama itu browser tidak bisa menampilkan
huruf yang diketik, jadi interaksi terasa tersendat (melebihi 200 ms).

Perbaikan (pilih dua):

- **Debounce**: tunggu pengguna berhenti mengetik (misalnya 300 ms) sebelum memfilter.
- **Kurangi pekerjaan**: cari di server dengan paginasi, atau siapkan index pencarian lebih dulu.
- **Pindahkan ke Web Worker**, sehingga main thread tetap bebas.
- Di React: `useDeferredValue` atau `useTransition` agar input tetap responsif sementara hasil
  diperbarui belakangan.

## Soal 6

Ulasan yang datang belakangan mendorong tombol "Pinjam" ke bawah tepat saat pengguna akan mengklik
(CLS, dan salah klik). Perbaikan: siapkan tempat untuk ulasan dengan tinggi tetap (skeleton) sejak
awal, atau tampilkan ulasan **di bawah** tombol, bukan di atasnya.

## Soal 7

Cari dengan alat analisis bundle (misalnya `rollup-plugin-visualizer` untuk Vite) untuk melihat
library mana yang paling besar.

Cara mengecilkan (pilih tiga):

- Code splitting per halaman dengan `lazy` dan `import()`, terutama untuk halaman jarang dibuka.
- Mengganti library besar dengan yang kecil atau fitur bawaan browser (`Intl`, `fetch`).
- Import spesifik, bukan seluruh library.
- Menghapus dependency yang sudah tidak dipakai.
- Memindahkan pekerjaan ke server (SSR) untuk bagian yang tidak butuh interaksi.
