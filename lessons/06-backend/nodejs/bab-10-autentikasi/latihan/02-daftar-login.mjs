/*
  Node.js Bab 10 · Level 2: Daftar dan login

  Export app dengan dua rute. POST /auth/daftar (body { email, nama, password }; email valid
  dan disimpan huruf kecil, nama minimal 3, password minimal 8; salah → 400) → 201 { id,
  email, nama, peran } dengan peran "anggota"; email sudah ada → 409 { "error": "Email sudah
  terdaftar" }. POST /auth/login → 200 { id, nama, peran } dan cookie token (HttpOnly,
  SameSite=Lax, umur 2 jam) berisi JWT { sub: <id sebagai string>, peran } yang berlaku 2 jam;
  gagal → 401 { "error": "Email atau password salah" } untuk email tidak dikenal dan password
  salah. Respons tidak pernah berisi hash. Pakai modul dari Level 1.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-10-autentikasi/latihan/02-daftar-login.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import express from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { pool } from "./db.mjs";
import { hashPassword, cocokkanPassword } from "./01-password.mjs";

export const app = express();
app.use(express.json());
