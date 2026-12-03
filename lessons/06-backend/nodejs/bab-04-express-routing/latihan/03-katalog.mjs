/*
  Node.js Bab 4 · Level 3: Halaman, urutan, dan pencarian

  GET /buku menerima query opsional: cari (judul atau penulis mengandung teks, tanpa beda
  huruf besar), urut (judul, tahun, atau -tahun untuk terbaru dulu; bawaan judul), halaman
  (bawaan 1) dan per (bawaan 5, maksimal 20). Respons: { data, halaman, per, total,
  totalHalaman }, dengan total dihitung setelah pencarian. halaman/per yang bukan bilangan
  bulat ≥ 1, atau urut yang tidak dikenal → 400 { "error": "Query tidak valid" }. Data 12 buku
  sudah disediakan di file buku.json.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-04-express-routing/latihan/03-katalog.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import express from "express";
import { readFileSync } from "node:fs";

const buku = JSON.parse(readFileSync(new URL("./buku.json", import.meta.url), "utf8"));

export const app = express();
