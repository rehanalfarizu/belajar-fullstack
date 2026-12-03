/*
  Node.js Bab 9 · Level 1: Katalog dari database

  Export app dengan GET /buku (semua buku urut judul, atau hanya satu kategori jika ada
  ?kategori=; kategori tidak dikenal → 400 { "error": "Kategori tidak dikenal" }) dan GET
  /buku/:id (404 { "error": "Buku tidak ditemukan" }). Pakai pool dari ./db.mjs dan query
  berparameter. Kolom yang dikirim: id, judul, penulis, kategori, tahun, stok.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-09-node-dan-postgresql/latihan/01-katalog.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import express from "express";
import { pool } from "./db.mjs";

export const app = express();
