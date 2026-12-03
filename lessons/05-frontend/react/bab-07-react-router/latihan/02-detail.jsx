/*
  React Bab 7 · Level 2: Katalog dan detail

  Export Rute(): /buku menampilkan heading Katalog dan daftar semua judul sebagai tautan ke
  /buku/:id; /buku/:id menampilkan heading judul, paragraf penulis · tahun, dan tautan ←
  Katalog. Id yang bukan angka atau tidak ada → heading Buku tidak ditemukan dan tautan ←
  Katalog. Judul tab (document.title) di halaman detail adalah <judul> · Perpustakaan.

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-07-react-router/latihan/02-detail.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { MemoryRouter, Routes, Route, Link, useParams } from "react-router";
import { useEffect } from "react";
import { BUKU } from "./buku.js";

export function Rute() {
  return null;
}

export default function Aplikasi() {
  return (
    <MemoryRouter initialEntries={["/buku"]}>
      <Rute />
    </MemoryRouter>
  );
}
