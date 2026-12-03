/*
  Node.js Bab 4 · Level 1: Daftar dan detail anggota

  Export app Express dengan dua rute: GET /anggota mengembalikan semua anggota, GET
  /anggota/:nim mengembalikan satu anggota berdasarkan NIM, atau 404 { "error": "Anggota tidak
  ditemukan" }.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-04-express-routing/latihan/01-anggota.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import express from "express";

const anggota = [
  { nim: "22.11.0001", nama: "Sari Wulandari" },
  { nim: "22.11.0002", nama: "Dodi Pratama" },
];

export const app = express();
