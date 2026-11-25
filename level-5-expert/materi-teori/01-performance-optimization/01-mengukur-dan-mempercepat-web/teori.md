# Mengukur dan Mempercepat Web: Core Web Vitals

> Waktu baca: 25 menit. Prasyarat: [performa frontend](../../../../level-3-frontend-react/materi-teori/06-frontend-performance-security/01-performa-dan-keamanan-frontend/teori.md)
> dan [aplikasi di production](../../../../level-4-fullstack-integrasi/materi-teori/07-production-optimization/01-aplikasi-di-production/teori.md).
> Percobaan dijalankan di Chromium dan dengan `vite build`.

## Kenapa ini penting

"Website-nya lambat" bukan laporan yang bisa diperbaiki. "LCP 4,8 detik karena gambar hero 3 MB"
bisa. Di level ini kamu belajar bahasa yang dipakai tim frontend dan Google untuk mengukur pengalaman
pengguna, dan cara menemukan penyebab di balik angkanya.

## Analogi: tiga pertanyaan pengunjung toko

1. **"Tokonya sudah buka?"** Seberapa cepat isi utama terlihat. (LCP)
2. **"Kasirnya cepat tanggap?"** Saat aku menekan tombol, seberapa cepat ada reaksi. (INP)
3. **"Raknya bergeser-geser?"** Apakah barang pindah tempat saat aku mau mengambilnya. (CLS)

## 1. Tiga Core Web Vitals

| Metrik | Mengukur | Baik |
|---|---|---|
| **LCP** (*Largest Contentful Paint*) | Kapan elemen terbesar di layar (gambar hero, judul besar) selesai tampil | ≤ 2,5 detik |
| **INP** (*Interaction to Next Paint*) | Berapa lama dari interaksi (klik, ketik) sampai layar menampilkan reaksi | ≤ 200 ms |
| **CLS** (*Cumulative Layout Shift*) | Seberapa banyak tata letak bergeser tanpa diminta | ≤ 0,1 |

INP menggantikan FID sejak 2024. Kalau tutorial masih menyebut FID, tutorial itu sudah lama.

### Lab dan lapangan

- **Data lab**: Lighthouse di DevTools, di komputermu, dengan kondisi buatan. Bagus untuk mencari
  penyebab dan membandingkan sebelum/sesudah.
- **Data lapangan**: pengukuran dari pengguna sungguhan (misalnya library `web-vitals` yang
  mengirim angka ke server, atau laporan Chrome UX Report untuk situs yang cukup ramai). Inilah yang
  dirasakan pengguna.

Skor Lighthouse 100 di laptop kencang tidak menjamin pengalaman pengguna HP murah dengan sinyal
lemah. Selalu uji dengan throttling.

## 2. LCP: buat isi utama cepat tampil

Penyebab umum LCP lambat dan obatnya:

| Penyebab | Obat |
|---|---|
| Gambar hero besar | Kompres, WebP/AVIF, ukuran sesuai layar (`srcset`), `fetchpriority="high"` untuk gambar utama |
| Gambar utama memakai `loading="lazy"` | Jangan lazy-load gambar yang langsung terlihat |
| Server lambat menjawab (TTFB tinggi) | Cache, query lebih cepat, CDN |
| Isi baru muncul setelah JavaScript dan API selesai (CSR) | Kirim HTML berisi konten (SSR/SSG), atau kecilkan JavaScript awal |
| CSS/font memblokir tampilan | Kecilkan CSS awal, `font-display: swap` |

## 3. INP: jangan memblokir main thread

Browser hanya punya satu *main thread* untuk menjalankan JavaScript dan menggambar layar. Selama
JavaScript sibuk, klik pengguna tidak mendapat reaksi.

Percobaan: tombol yang langsung mengerjakan perhitungan 300 ms, dibandingkan tombol yang lebih dulu
menampilkan "memproses..." lalu mengerjakan perhitungan yang sama di `setTimeout`:

| Versi | Durasi interaksi yang diukur browser |
|---|---|
| Langsung dikerjakan di handler | sekitar 304 ms |
| Tampilkan reaksi dulu, kerja berat ditunda | sekitar 16 ms |

Total pekerjaannya sama. Bedanya, pada versi kedua layar langsung merespons, sehingga pengguna tahu
klik-nya diterima. Cara lain mengurangi pekerjaan berat:

- Kurangi pekerjaan: paginasi, virtualization untuk daftar panjang.
- Pecah pekerjaan besar menjadi bagian kecil, atau pindahkan ke **Web Worker**.
- Di React, `useTransition` atau `useDeferredValue` untuk pembaruan yang tidak mendesak (misalnya
  hasil filter saat mengetik).

## 4. CLS: siapkan tempat sebelum isi datang

Percobaan: gambar yang baru selesai dimuat 0,8 detik setelah halaman tampil, di atas sebuah paragraf.

| Gambar | CLS |
|---|---|
| Tanpa `width` dan `height` | 0,022 (paragraf terdorong ke bawah saat gambar datang) |
| Dengan `width="600" height="300"` | 0,000 |

Dengan `width` dan `height`, browser tahu perbandingan ukurannya dan menyiapkan tempat sejak awal,
walaupun ukuran tampilannya diatur CSS (`width: 100%; height: auto`).

Penyebab CLS lain: iklan atau banner yang disisipkan di atas konten, font yang berganti ukuran, dan
konten yang dimuat dari API lalu mendorong isi di bawahnya. Siapkan tempatnya (skeleton dengan tinggi
tetap) atau tampilkan di bawah konten yang sedang dibaca.

## 5. JavaScript yang lebih kecil

Setiap kilobyte JavaScript harus diunduh, dibaca, dan dijalankan, dan itu mahal di HP murah.

- **Code splitting**: percobaan dengan `vite build` dan `lazy(() => import("./LaporanAdmin.jsx"))`
  menghasilkan file terpisah `LaporanAdmin-....js` (sekitar 213 kB, 20 kB setelah gzip) yang hanya
  diunduh saat laporan dibuka.
- **Periksa isi bundle**: alat seperti `rollup-plugin-visualizer` menunjukkan library mana yang
  paling besar.
- **Pilih library dengan sadar**: satu library tanggal yang besar untuk memformat satu tanggal bisa
  diganti `Intl.DateTimeFormat` bawaan browser.
- **Import yang spesifik**: `import { debounce } from "lodash-es"`, bukan seluruh library.

## 6. Alur kerja optimasi

1. **Ukur** dengan Lighthouse (mode mobile, throttling) dan catat angkanya.
2. **Baca diagnosis**: elemen LCP apa? Long task apa? Elemen mana yang bergeser?
3. **Perbaiki satu hal.**
4. **Ukur lagi** dan catat perbedaannya.
5. **Pantau di lapangan** setelah deploy.

Catatan "LCP 4,8 s → 2,1 s setelah mengompres gambar hero dan menghapus lazy-load-nya" adalah cerita
interview yang kuat.

## Kesalahan umum

- Mengoptimasi tanpa mengukur.
- Hanya menguji di laptop kencang tanpa throttling.
- `loading="lazy"` untuk gambar utama di bagian atas halaman.
- Gambar tanpa `width` dan `height`.
- Perhitungan berat langsung di event handler.
- Menambah library besar untuk masalah kecil.

## Ringkasan

- LCP (≤ 2,5 s): isi utama cepat tampil. INP (≤ 200 ms): reaksi cepat. CLS (≤ 0,1): tata letak stabil.
- Data lab untuk mencari penyebab, data lapangan untuk tahu yang dirasakan pengguna.
- INP buruk karena main thread sibuk: tampilkan reaksi dulu, pecah atau pindahkan pekerjaan berat.
- CLS dicegah dengan menyiapkan tempat: `width`/`height`, skeleton bertinggi tetap.
- Kecilkan JavaScript dengan code splitting dan pemilihan library yang sadar.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [01-latihan-performa](../../../materi-praktikum/01-latihan-performa/TUGAS.md) soal 01–03.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [piramida test](../../02-testing/01-piramida-test/teori.md).
