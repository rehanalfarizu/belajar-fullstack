/*
  React Bab 2 · Level 2: Kartu buku dari objek

  Export KartuBuku({ buku, tingkat = 2 }) yang menerima satu objek buku ({ judul, penulis,
  tahun, stok }) dan merender <article> berisi heading (level dari props tingkat: 2 → <h2>, 3
  → <h3>), paragraf penulis (tahun), dan Lencana dari Level 1. Default export menampilkan 3
  kartu dari array CONTOH dengan memanggil KartuBuku tiga kali (tanpa map, itu bab 4).

  Uji dari folder lessons/05-frontend/react:
    npm run uji -- bab-02-komponen-dan-props/latihan/02-kartu.test.jsx

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { Lencana } from "./01-lencana.jsx";

const CONTOH = [
  { judul: "Laskar Pelangi", penulis: "Andrea Hirata", tahun: 2005, stok: 3 },
  { judul: "Sang Pemimpi", penulis: "Andrea Hirata", tahun: 2006, stok: 0 },
  { judul: "Sapiens", penulis: "Yuval Noah Harari", tahun: 2011, stok: 2 },
];

export function KartuBuku({ buku, tingkat = 2 }) {
  return null;
}

export default function Contoh() {
  return null;
}
