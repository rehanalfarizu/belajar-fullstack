/*
  Node.js Bab 11 · Level 2: Peminjaman: semua, milik sendiri, dan IDOR

  Export app (pakai cookieParser, wajibLogin dari ./auth.mjs, dan izinkan dari Level 1). GET
  /peminjaman: petugas melihat semua, anggota hanya miliknya, pengguna tanpa anggotaId → [].
  Setiap item { id, anggota, judul, tanggalPinjam, jatuhTempo, tanggalKembali } (anggota =
  nama), urut id. GET /peminjaman/:id: milik orang lain bagi anggota → 404 { "error":
  "Peminjaman tidak ditemukan" }. POST /peminjaman/:id/kembali: hanya petugas (anggota → 403);
  isi tanggal_kembali = CURRENT_DATE dan kembalikan item yang sama bentuknya; sudah
  dikembalikan → 409.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-11-otorisasi/latihan/02-peminjaman.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import express from "express";
import cookieParser from "cookie-parser";
import { pool } from "./db.mjs";
import { wajibLogin } from "./auth.mjs";
import { izinkan } from "./01-izinkan.mjs";

export const app = express();
app.use(cookieParser());
