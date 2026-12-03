/*
  React Bab 7 · Level 1: Navigasi dengan penanda aktif

  Export Rute() (tanpa router di dalamnya) dengan tata letak: <nav aria-label="Utama"> berisi
  NavLink Beranda (/), Katalog (/buku), Tentang (/tentang), lalu <main> dengan Outlet.
  Halaman: / → heading Beranda; /buku → heading Katalog; /tentang → heading Tentang kami;
  alamat lain → heading Halaman tidak ditemukan dan tautan Kembali ke beranda. Pastikan
  Beranda tidak ikut aktif di /buku (cari prop end). Default export membungkus dengan
  MemoryRouter.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-07-react-router/latihan/01-navigasi.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { MemoryRouter, Routes, Route, NavLink, Link, Outlet } from "react-router";

export function Rute() {
  return null;
}

export default function Aplikasi() {
  return (
    <MemoryRouter>
      <Rute />
    </MemoryRouter>
  );
}
