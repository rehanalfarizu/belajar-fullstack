# Soal Teori: CSR, SSR, dan SSG

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: View source

Kamu membuka *View Page Source* di dua situs:

- Situs A: `<div id="root"></div>` dan satu tag `<script>`.
- Situs B: seluruh daftar artikel sudah ada di HTML.

Situs mana yang memakai CSR? Situs mana yang lebih mudah dibaca mesin pencari, dan kenapa?

## Soal 2: Pilih strategi

Pilih CSR, SSR, SSG, atau SSG + revalidate, lalu beri alasannya:

a. Halaman "Tentang Kami" yang berubah setahun sekali.
b. Halaman keranjang belanja yang berbeda untuk setiap pengguna.
c. Panel admin untuk 3 karyawan, di balik login.
d. Halaman daftar 500 resep yang bertambah beberapa kali sehari.

## Soal 3: Error saat build

```jsx
// app/kalkulator/page.js
import { useState } from "react";

export default function Kalkulator() {
  const [a, setA] = useState(0);
  return <input value={a} onChange={(e) => setA(e.target.value)} />;
}
```

`next build` gagal. Kenapa, dan bagaimana memperbaikinya?

## Soal 4: Data tidak berubah

```jsx
// app/jadwal/page.js
export default async function Jadwal() {
  const res = await fetch("https://api.bioskopku.com/jadwal");
  const jadwal = await res.json();
  return <ul>{jadwal.map((j) => <li key={j.id}>{j.film}</li>)}</ul>;
}
```

Admin menambah jadwal baru di database, tapi halaman `/jadwal` di production tidak pernah berubah.
Output build menampilkan `○ /jadwal`. Jelaskan apa yang terjadi dan dua cara memperbaikinya.

## Soal 5: Arti simbol build

Apa arti `○`, `●`, dan `ƒ` di output `next build`?

## Soal 6: Rahasia

Boleh atau tidak? Jelaskan.

a. Membaca `process.env.DATABASE_URL` di Server Component.
b. Membaca `process.env.DATABASE_URL` di komponen bertanda `"use client"`.
