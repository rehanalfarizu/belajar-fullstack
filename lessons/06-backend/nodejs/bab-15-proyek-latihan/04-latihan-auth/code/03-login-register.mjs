/**
 * ============================================================
 * LATIHAN 4.3: API Register dan Login
 * ============================================================
 * Materi  : Autentikasi dan otorisasi
 * Tujuan  : Membangun endpoint register dan login yang lengkap dan aman:
 *           validasi input, hashing password, dan JWT di cookie HttpOnly.
 *
 * Persyaratan:
 * - POST /register: { name, email, password } -> hash password, simpan
 * - Validasi: name min 3 karakter, email valid, password min 8 karakter
 * - Email sudah terdaftar -> 409 Conflict
 * - POST /login: { email, password } -> cocokkan, kirim JWT lewat cookie
 *   HttpOnly (seperti bab 10), BUKAN di body respons
 * - Email tidak ada dan password salah memberi pesan yang SAMA
 * - Centralized error handler
 *
 * Paket   : express, bcryptjs, jsonwebtoken, cookie-parser (sudah ada di package.json bab ini)
 * Jalankan: JWT_SECRET=... node 04-latihan-auth/code/03-login-register.mjs
 *           (atau taruh JWT_SECRET di .env lalu: node --env-file=.env ...)
 * ============================================================
 */

import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const app = express();
const PORT = 3000;
const SALT_ROUNDS = 10;

// Rahasia dari environment, bukan ditulis di kode. Gagal cepat kalau kurang.
const SECRET_KEY = process.env.JWT_SECRET;
if (!SECRET_KEY || SECRET_KEY.length < 32) {
  console.error("JWT_SECRET wajib diisi, minimal 32 karakter.");
  process.exit(1);
}

// ============================================================
// PENYIMPANAN DI MEMORI
// TODO(human): const users = []; // { id, name, email, passwordHash }

// ============================================================
// MIDDLEWARE
// TODO(human): aktifkan express.json()

// ============================================================
// ERROR KUSTOM
// TODO(human): class ValidationError extends Error (statusCode 400)
// TODO(human): class ConflictError extends Error (statusCode 409)

// ============================================================
// VALIDASI
// TODO(human): tulis validateRegister(data) sesuai soal.
// Setelah jalan, coba ganti dengan skema Zod (bab 6).

// ============================================================
// ROUTE: POST /register
// TODO(human): Di handler:
// 1. validateRegister(req.body)
// 2. Email sudah ada -> throw new ConflictError('Email sudah terdaftar')
// 3. Hash password: await bcrypt.hash(req.body.password, SALT_ROUNDS)
// 4. Simpan ke array users (simpan hash-nya, jangan password aslinya)
// 5. res.status(201).json({ message: 'Registrasi berhasil', userId: newUser.id })

// ============================================================
// ROUTE: POST /login
// TODO(human): Di handler:
// 1. Cari user berdasarkan email
// 2. Kalau user tidak ada ATAU bcrypt.compare(...) salah:
//    401 { error: 'Unauthorized', message: 'Email atau password salah' }
//    Pesannya sama untuk dua kasus, supaya penyerang tidak bisa menebak
//    email mana yang terdaftar.
// 3. Kalau cocok:
//    const token = jwt.sign({ sub: String(user.id) }, SECRET_KEY,
//      { algorithm: 'HS256', expiresIn: '2h' });
//    res.cookie('token', token, { httpOnly: true, sameSite: 'lax',
//      secure: process.env.NODE_ENV === 'production', maxAge: 2 * 60 * 60 * 1000 });
// 4. res.json({ message: 'Login berhasil', user: { id, name, email } })
//    Token TIDAK dikirim di body. Browser menyimpannya di cookie yang
//    tidak bisa dibaca JavaScript, jadi aman dari pencurian lewat XSS.

// ============================================================
// CENTRALIZED ERROR HANDLER
// TODO(human): app.use((err, req, res, next) => { ... })
// Error yang punya statusCode: kirim status dan pesannya.
// Error lain: 500 dengan pesan umum, detailnya cukup di console.error.

app.listen(PORT, () => {
  console.log(`Auth API berjalan di http://localhost:${PORT}`);
  console.log('POST /register -> { "name": "Budi", "email": "budi@email.com", "password": "rahasia123" }');
  console.log('POST /login    -> { "email": "budi@email.com", "password": "rahasia123" }');
});

// ============================================================
// KELUARAN YANG DIHARAPKAN (respons HTTP):
// ============================================================
// POST /register (valid)          -> 201: { "message": "Registrasi berhasil", "userId": 1 }
// POST /register (email terpakai) -> 409: { "error": "ConflictError", "message": "Email sudah terdaftar" }
// POST /register (email salah)    -> 400: { "error": "ValidationError", "message": "Format email tidak valid" }
// POST /login (valid)             -> 200: { "message": "Login berhasil", "user": {...} }
//                                    + header Set-Cookie: token=...; HttpOnly; SameSite=Lax
// POST /login (password salah)    -> 401: { "error": "Unauthorized", "message": "Email atau password salah" }
// POST /login (email tidak ada)   -> 401: pesan yang sama persis
// ============================================================
