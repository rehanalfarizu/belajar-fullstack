/*
  Node.js Bab 11 · Level 3: Ulasan dengan aturan pemilik

  Tabel ulasan (bab 8 Level 3) dibuat uji dari latihan/ulasan.sql, sudah berisi ulasan Sari
  untuk buku 1 dan Dodi untuk buku 3. Export app dengan: GET /buku/:id/ulasan (terbuka tanpa
  login) → [{ id, nama, nilai, komentar }] urut id; POST /buku/:id/ulasan (body { nilai,
  komentar? }, nilai 1–5) hanya untuk peran anggota (petugas → 403 { "error": "Hanya anggota
  yang bisa mengulas" }), buku tidak ada → 404, sudah pernah mengulas → 409 → berhasil 201 {
  id, bukuId, nilai, komentar }; PATCH /ulasan/:id hanya pemiliknya (lainnya → 403 { "error":
  "Bukan ulasan milikmu" }), hanya nilai dan komentar yang bisa diubah; DELETE /ulasan/:id
  pemilik atau petugas → 204, lainnya → 403. Ulasan tidak ada → 404.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-11-otorisasi/latihan/03-ulasan.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import express from "express";
import cookieParser from "cookie-parser";
import { z } from "zod";
import { pool } from "./db.mjs";
import { wajibLogin } from "./auth.mjs";

export const app = express();
app.use(express.json());
app.use(cookieParser());
