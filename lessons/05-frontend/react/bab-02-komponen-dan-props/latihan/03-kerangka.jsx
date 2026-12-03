/*
  React Bab 2 · Level 3: Kerangka halaman

  Export Kerangka({ judul, samping, children }): merender <header> berisi <h1> judul, <main>
  berisi children, dan <aside> berisi samping hanya kalau samping diberikan (kalau tidak,
  <aside> tidak ada sama sekali, bukan kosong). Juga <footer> berisi © 2026 Perpustakaan
  Amikom. Default export: halaman Katalog yang memakai Kerangka dengan KartuBuku dari Level 2
  di dalamnya dan daftar jam buka sebagai samping.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-02-komponen-dan-props/latihan/03-kerangka.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { KartuBuku } from "./02-kartu.jsx";

export function Kerangka({ judul, samping, children }) {
  return null;
}

export default function HalamanKatalog() {
  return null;
}
