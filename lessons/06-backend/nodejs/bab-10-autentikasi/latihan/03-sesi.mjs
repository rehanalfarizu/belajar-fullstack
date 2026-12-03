/*
  Node.js Bab 10 · Level 3: Middleware wajibLogin dan sesi

  Export wajibLogin dan app. wajibLogin mengambil token dari cookie token atau header
  Authorization: Bearer <token>, memverifikasi JWT, lalu memuat pengguna dari database (supaya
  pengguna yang sudah dihapus atau diganti perannya langsung berlaku) dan menyimpan
  req.pengguna = { id, nama, peran, anggotaId }. Respons 401: tanpa token, token palsu, atau
  pengguna sudah tidak ada → { "error": "Belum login" }; token kedaluwarsa → { "error": "Sesi
  berakhir, silakan login lagi" }. Rute: GET /auth/saya → req.pengguna; POST /auth/logout →
  hapus cookie, 204.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-10-autentikasi/latihan/03-sesi.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import express from "express";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import { pool } from "./db.mjs";

export async function wajibLogin(req, res, next) {
}

export const app = express();
app.use(cookieParser());
