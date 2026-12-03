# Kunci Jawaban: CSR, SSR, dan SSG

Perilaku build, `cache: "no-store"`, dan error `useState` sudah dicek dengan Next.js 16.4.

---

## Soal 1

Situs A memakai CSR: HTML-nya kosong, dan isinya dibuat JavaScript di browser. Situs B lebih mudah
dibaca mesin pencari dan pratinjau tautan, karena isinya sudah ada di HTML tanpa perlu menjalankan
JavaScript.

## Soal 2

a. **SSG**: isinya jarang berubah, jadi cukup dibuat sekali saat build.
b. **SSR** (atau CSR): isinya berbeda per pengguna dan harus selalu terbaru, jadi tidak bisa dibuat
   saat build.
c. **CSR**: tidak perlu dibaca mesin pencari, penggunanya sedikit, dan semuanya di balik login.
   Vite + React sudah cukup.
d. **SSG + revalidate (ISR)**: tetap cepat seperti halaman statis, dan datanya diperbarui berkala,
   misalnya `export const revalidate = 300`.

## Soal 3

Di App Router, komponen adalah **Server Component** secara bawaan. `useState` hanya bisa dipakai di
Client Component, sehingga Next.js menolaknya dengan pesan "You're importing a module that depends
on `useState` into a React Server Component module...". Perbaikan: tambahkan `"use client";` di
baris paling atas file. Lebih rapi lagi, pisahkan bagian interaktif ke komponen kecil bertanda
`"use client"` dan biarkan halamannya tetap Server Component.

## Soal 4

`○` berarti halaman dibuat **statis saat build**. `fetch` tanpa opsi tidak membuat halaman
dinamis, sehingga data jadwal diambil sekali saat build lalu dibekukan.

Perbaikan:

1. Selalu ambil data terbaru: `fetch(url, { cache: "no-store" })`. Halaman menjadi `ƒ` (dinamis).
2. Perbarui berkala: `export const revalidate = 60;` di file halaman. Halaman tetap cepat, dan
   datanya dibuat ulang paling sering setiap 60 detik.

## Soal 5

- `○` (Static): HTML dibuat saat build.
- `●` (SSG): HTML dibuat saat build untuk setiap parameter dari `generateStaticParams`.
- `ƒ` (Dynamic): HTML dibuat di server pada setiap request (SSR).

## Soal 6

a. **Boleh.** Server Component hanya berjalan di server dan kodenya tidak dikirim ke browser.
b. **Tidak boleh.** Komponen `"use client"` dikirim ke browser. Next.js hanya memasukkan variabel
   berawalan `NEXT_PUBLIC_` ke kode browser, jadi nilainya akan `undefined`. Kalau diberi awalan
   itu supaya "jalan", rahasianya justru bocor ke semua pengunjung.
