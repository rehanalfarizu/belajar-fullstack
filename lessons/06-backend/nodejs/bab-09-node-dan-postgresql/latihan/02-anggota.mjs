/*
  Node.js Bab 9 · Level 2: Anggota: tambah dan hapus

  Export app dengan POST /anggota (body { nama, nim, prodi } divalidasi Zod seperti bab 6;
  berhasil → 201 dengan baris dari RETURNING) dan DELETE /anggota/:id. Jangan memeriksa NIM
  ganda dengan SELECT lebih dulu: biarkan INSERT mencoba, lalu ubah error 23505 menjadi 409 {
  "error": "NIM sudah terdaftar" }. DELETE: tidak ada → 404; masih punya riwayat peminjaman
  (23503) → 409 { "error": "Anggota masih punya riwayat peminjaman" }; berhasil → 204. Error
  lain → 500 tanpa membocorkan pesan database.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-09-node-dan-postgresql/latihan/02-anggota.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import express from "express";
import { z } from "zod";
import { pool } from "./db.mjs";

export const app = express();
app.use(express.json());
