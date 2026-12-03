// ============================================================
// SOAL 01 — REGISTER & LOGIN (JWT)
// ============================================================
// Starter ini sengaja berisi kerangka + TODO(human). Tulis isinya sendiri.
// Jawaban lengkap ada di ../solusi-jangan-dibuka-dulu.md (buka SETELAH
// punyamu jalan, atau benar-benar buntu).
//
// Install : npm install express bcryptjs jsonwebtoken cors
// Jalankan: node --env-file=.env code/01-register-login-jwt.mjs
//           (.env berisi JWT_SECRET, salin dari ../.env.example)
// ============================================================

import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cors from "cors";

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET wajib diisi dan minimal 32 karakter");
}

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

// Penyimpanan user in-memory (di aplikasi nyata diganti database)
const users = [];

// TODO(human): POST /api/auth/register
// Petunjuk : Gambar dulu alurnya di kertas: input apa, dicek apa, disimpan apa,
//            dikembalikan apa. Express 5: tanpa body JSON, req.body bernilai
//            undefined, jadi pakai `req.body ?? {}`. Validasi nama, email, dan password (minimal 8
//            karakter). Email yang sudah terdaftar itu status code apa? Password
//            TIDAK boleh disimpan apa adanya dan TIDAK boleh ikut di response.
//            Cek dokumentasi `bcryptjs` untuk fungsi hash dan arti "salt rounds".
// Selesai kalau: register valid -> 201 tanpa field password; email yang sama
//            didaftarkan lagi -> ditolak; `console.log(users)` menunjukkan
//            password berupa hash (diawali `$2`).

// TODO(human): POST /api/auth/login
// Petunjuk : Cari user, bandingkan password dengan hash-nya (fungsi compare
//            bcryptjs itu async, jangan lupa await). Email tidak ada dan
//            password salah sebaiknya memberi pesan yang SAMA, dan waktu
//            responsnya juga sebaiknya mirip (tetap jalankan compare walau
//            email tidak ada). Kenapa? Isi
//            token (payload) bisa dibaca siapa saja — apa yang aman ditaruh
//            di sana? Beri masa berlaku (lihat opsi `expiresIn` di README
//            jsonwebtoken).
// Selesai kalau: login benar -> token + info user (tanpa password); login salah
//            (email atau password) -> pesan identik; token tampil di jwt.io
//            (token latihan saja!) dengan payload yang kamu harapkan.

// TODO(human): fungsi authMiddleware(req, res, next)
// Petunjuk : Token datang lewat header `Authorization: Bearer <token>`. Tiga
//            keadaan berbeda: header tidak ada, token rusak/palsu, token
//            kedaluwarsa. Tulis dulu versi yang hanya console.log header lalu
//            next(), baru isi verifikasinya. Patok algoritmanya saat verify:
//            { algorithms: ["HS256"] }.
// Selesai kalau: tanpa token -> 401; token diubah satu huruf -> ditolak; token
//            valid -> handler berikutnya jalan dan `req.user` terisi.

// TODO(human): GET /api/auth/me (dilindungi authMiddleware)
// Petunjuk : Ambil user dari data token, lalu cari datanya di `users`.
//            Apa yang terjadi kalau user sudah tidak ada tapi token masih sah?
// Selesai kalau: dengan token valid mengembalikan data user tanpa password.

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Auth server running" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Auth server berjalan di http://localhost:${PORT}`);
});
