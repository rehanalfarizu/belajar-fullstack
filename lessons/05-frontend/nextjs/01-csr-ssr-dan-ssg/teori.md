# CSR, SSR, dan SSG: Di Mana HTML-mu Dibuat?

> Waktu baca: 20 menit. **Opsional** untuk rencana 20 minggu (Next.js ditunda). Baca supaya kamu
> paham istilahnya saat membaca lowongan atau ditanya di interview. Prasyarat: semua topik React.

## Kenapa ini penting

Banyak lowongan frontend menyebut Next.js, dan pertanyaan "apa bedanya SSR dan CSR?" cukup sering
muncul. Kamu tidak harus menguasai Next.js sekarang, tapi kamu perlu tahu **masalah apa** yang
diselesaikannya. Konsep ini juga berlaku di luar Next.js, termasuk di Laravel (Blade adalah SSR)
dan Nuxt untuk Vue.

## Analogi: restoran

- **CSR** (*Client-Side Rendering*): restoran memberimu bahan mentah dan resep. Kamu memasak sendiri
  di meja. Lama sebelum makanan siap, tapi setelah itu kamu bisa mengubahnya sesuka hati.
- **SSR** (*Server-Side Rendering*): dapur memasak saat kamu memesan, lalu menyajikan makanan
  jadi. Selalu segar, tapi dapur bekerja untuk setiap pesanan.
- **SSG** (*Static Site Generation*): makanan dimasak pagi hari dan disimpan di etalase. Langsung
  diambil, sangat cepat, tapi isinya sama sampai etalase diisi ulang.

## 1. CSR: yang kamu buat dengan Vite + React

Buka *View Page Source* (Ctrl+U) di aplikasi Vite React. Isinya kurang lebih:

```html
<body>
  <div id="root"></div>
  <script type="module" src="/assets/index-xxxx.js"></script>
</body>
```

Halaman kosong. Browser harus mengunduh JavaScript, menjalankannya, lalu mengambil data dari API,
baru pengguna melihat isinya.

- Kelebihan: hosting murah (cukup file statis), interaksi setelah dimuat terasa cepat.
- Kekurangan: layar kosong lebih lama di HP lambat, dan mesin pencari serta pratinjau tautan
  (WhatsApp, LinkedIn) bisa tidak melihat isinya.

Untuk dashboard admin atau aplikasi di balik login, CSR biasanya sudah cukup.

## 2. SSR dan SSG dengan Next.js

Next.js menjalankan komponen React **di server** dan mengirim HTML yang sudah berisi data. Contoh
berikut diuji dengan Next.js 16 (App Router), dengan API kecil yang mencatat berapa kali datanya
diminta.

```jsx
// app/produk/page.js  →  halaman /produk
import Tombol from "./Tombol";

export default async function DaftarProduk() {
  const res = await fetch("http://localhost:4600/produk", { cache: "no-store" });
  const produk = await res.json();
  return (
    <main>
      <ul>{produk.map((p) => <li key={p.id}>{p.nama}</li>)}</ul>
      <Tombol />
    </main>
  );
}
```

Perhatikan:

- Komponen boleh `async` dan langsung `await fetch`. Tanpa `useEffect` dan tanpa state loading.
  Ini **Server Component**, yang berjalan di server dan tidak dikirim ke browser.
- Karena kodenya hanya berjalan di server, komponen ini juga boleh membaca database atau variabel
  rahasia secara langsung.

Komponen yang butuh interaksi (state, klik) harus ditandai `"use client"`:

```jsx
// app/produk/Tombol.js
"use client";
import { useState } from "react";

export default function Tombol() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>Suka {n}</button>;
}
```

Hasil percobaan untuk halaman `/produk`:

- HTML dari server sudah berisi daftar produk. Dengan JavaScript **dimatikan**, browser tetap
  menampilkan `Kopi` dan `Teh` serta tombol `Suka 0`.
- Dengan JavaScript aktif, tombol bisa diklik (`Suka 2` setelah dua klik). Proses React
  "menghidupkan" HTML dari server ini disebut **hidrasi**.

## 3. Statis atau dinamis ditentukan saat build

Saat `next build`, Next.js memutuskan cara setiap halaman dibuat. Hasil build percobaan:

```
Route (app)                Revalidate  Expire
┌ ○ /
├ ○ /berita                        1m      1y
├ ƒ /produk
├   /produk/[id]
│ ├ ● /produk/1
│ └ ● /produk/2
└ ○ /statis-fetch-default

○  (Static)   prerendered as static content
●  (SSG)      prerendered as static HTML (uses generateStaticParams)
ƒ  (Dynamic)  server-rendered on demand
```

| Halaman | Kodenya | Hasil |
|---|---|---|
| `/` | Tanpa data | Statis, dibuat sekali saat build |
| `/produk` | `fetch(..., { cache: "no-store" })` | **Dinamis (SSR)**, dibuat ulang di setiap request. Di percobaan, penghitung data naik setiap kali halaman dibuka |
| `/produk/1`, `/produk/2` | `generateStaticParams()` mengembalikan id 1 dan 2 | **SSG**, satu file HTML per id dibuat saat build |
| `/berita` | `export const revalidate = 60` | Statis, tapi dibuat ulang paling sering setiap 60 detik (ISR) |
| `/statis-fetch-default` | `fetch(url)` tanpa opsi | **Statis**. Datanya dibekukan saat build, dan penghitungnya tetap 1 walaupun dibuka berkali-kali |

Baris terakhir adalah jebakan. `fetch` tanpa opsi di halaman yang tidak memakai fitur dinamis
membuat halaman itu statis, sehingga data baru di database tidak muncul. Kalau datanya harus selalu
terbaru, tulis `cache: "no-store"` atau pakai `revalidate`. Aturan caching Next.js pernah berubah
antar versi mayor, jadi selalu periksa **output build** proyekmu, bukan hanya mengandalkan ingatan.

## 4. Memilih

| Kebutuhan | Pilihan |
|---|---|
| Dashboard admin di balik login | CSR (Vite + React) sudah cukup |
| Halaman blog, dokumentasi, landing page | SSG |
| Katalog produk yang berubah sesekali | SSG + revalidate (ISR) |
| Halaman yang berbeda per pengguna atau harus selalu terbaru | SSR |

Satu aplikasi Next.js bisa mencampur semuanya per halaman.

## Kesalahan umum

- Memakai `useState` atau `onClick` di Server Component tanpa `"use client"`. Next.js akan
  menolaknya saat build.
- Menandai semua file `"use client"` sehingga keuntungan Server Component hilang.
- Mengira data di halaman statis akan berubah sendiri.
- Membaca variabel rahasia di komponen `"use client"`. Komponen itu dikirim ke browser.

## Ringkasan

- CSR: browser membuat HTML dengan JavaScript. Sederhana, tapi awalnya kosong.
- SSR: server membuat HTML di setiap request. Selalu baru.
- SSG: HTML dibuat saat build. Paling cepat, tapi datanya beku sampai dibuat ulang.
- Di Next.js App Router, komponen berjalan di server secara bawaan. Interaksi butuh `"use client"`.
- Periksa tanda `○`, `●`, dan `ƒ` di output `next build` untuk tahu cara setiap halaman dibuat.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Referensi lengkap Next.js: [README.md](../README.md).
- Topik berikutnya: [deployment](../../../../docs/devops/deployment/01-dari-laptop-ke-internet/teori.md).
