/**
 * ============================================================
 * LATIHAN 4.4: Middleware Autentikasi
 * ============================================================
 * Materi  : Autentikasi dan otorisasi
 * Tujuan  : Membuat middleware yang memeriksa JWT di setiap request
 *           dan melindungi route tertentu.
 *
 * Persyaratan:
 * - Middleware authenticateToken -> ambil token dari cookie `token`
 *   (dibaca dengan cookie-parser, seperti bab 10)
 * - Periksa token dengan jwt.verify(), algoritma dipatok HS256
 * - Token tidak ada / tidak valid / kedaluwarsa -> 401
 *   (403 baru dipakai kalau token valid tapi perannya tidak cukup)
 * - Token valid -> req.user = hasil decode, lalu next()
 * - GET /protected dan GET /profile -> pakai middleware
 * - GET /public -> tanpa middleware
 *
 * Paket   : express, jsonwebtoken, cookie-parser (sudah ada di package.json bab ini)
 * Jalankan: JWT_SECRET=... node 04-latihan-auth/code/04-auth-middleware.mjs
 * ============================================================
 */

import express from "express";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";

const app = express();
const PORT = 3000;

const SECRET_KEY = process.env.JWT_SECRET;
if (!SECRET_KEY || SECRET_KEY.length < 32) {
  console.error("JWT_SECRET wajib diisi, minimal 32 karakter.");
  process.exit(1);
}

app.use(express.json());
app.use(cookieParser());

// ============================================================
// USER DI MEMORI (simulasi)
// TODO(human): const users = [{ id: 1, email: 'user@email.com', passwordHash: '...' }];
// Buat hash-nya dengan bcrypt, seperti soal 01.

// ============================================================
// MIDDLEWARE: authenticateToken
// TODO(human): tulis authenticateToken(req, res, next):
// 1. const token = req.cookies.token
// 2. Tidak ada -> 401 { error: 'Unauthorized', message: 'Token diperlukan' }
// 3. try { req.user = jwt.verify(token, SECRET_KEY, { algorithms: ['HS256'] }); next(); }
//    catch -> 401 { error: 'Unauthorized', message: 'Token tidak valid' }
//
// Catatan: klien non-browser (aplikasi mobile, skrip) biasanya mengirim
// header `Authorization: Bearer <token>`. Untuk browser, cookie HttpOnly
// lebih aman karena JavaScript tidak bisa membacanya.

// ============================================================
// ROUTE: POST /login (untuk mendapatkan cookie token)
// TODO(human): cocokkan email + password, lalu res.cookie('token', ...)
// dengan httpOnly: true dan sameSite: 'lax' (lihat soal 03)

// ============================================================
// ROUTE: POST /logout
// TODO(human): res.clearCookie('token') lalu 204

// ============================================================
// ROUTE: GET /public (tanpa proteksi)
// TODO(human): tulis app.get('/public', ...)

// ============================================================
// ROUTE: GET /protected (dengan proteksi)
// TODO(human): tulis app.get('/protected', authenticateToken, ...)

// ============================================================
// ROUTE: GET /profile (dengan proteksi)
// TODO(human): tulis app.get('/profile', authenticateToken, ...)

app.listen(PORT, () => {
  console.log(`Auth Server berjalan di http://localhost:${PORT}`);
  console.log("");
  console.log("UJI DENGAN curl (-c menyimpan cookie, -b mengirimnya):");
  console.log("1. Login:    curl -i -c kue.txt -X POST localhost:3000/login -H 'Content-Type: application/json' -d '{...}'");
  console.log("2. Publik:   curl -i localhost:3000/public");
  console.log("3. Tanpa cookie (harus 401): curl -i localhost:3000/protected");
  console.log("4. Dengan cookie (harus 200): curl -i -b kue.txt localhost:3000/protected");
});

// ============================================================
// KELUARAN YANG DIHARAPKAN:
// ============================================================
// GET /public (tanpa cookie)       -> 200: { "message": "Halaman publik - semua orang bisa akses" }
// GET /protected (tanpa cookie)    -> 401: { "error": "Unauthorized", "message": "Token diperlukan" }
// GET /protected (cookie valid)    -> 200: { "message": "Selamat datang di area terproteksi!", "user": { "sub": "1", ... } }
// GET /protected (token diubah)    -> 401: { "error": "Unauthorized", "message": "Token tidak valid" }
// ============================================================
