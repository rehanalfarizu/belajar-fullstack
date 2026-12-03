/*
  Node.js Bab 12 · Level 3: Uji keamanan login

  Tulis uji untuk buatApp() dari ./login.mjs. Satu akun: sari@perpus.test / sari12345, nama
  Sari Wulandari. Spesifikasi POST /login { email, password }: benar → 200 { nama } (tidak ada
  field lain) dan cookie token yang HttpOnly; salah, kosong, atau email tidak dikenal →
  semuanya 401 dengan pesan yang sama; setelah 5 kali gagal berturut-turut untuk satu email,
  percobaan berikutnya (walau benar) → 429; login yang berhasil mengatur ulang hitungan gagal.
  Harus menangkap 7 versi salah. Setiap versi salah adalah celah keamanan sungguhan: di
  jawaban.md, tulis kerugian yang bisa ditimbulkan setiap celah.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-12-menguji-api/latihan/03-login.uji.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { test } from "node:test";
import assert from "node:assert/strict";
import { jalankan } from "../../alat/uji-http.mjs";
import { buatApp } from "./login.mjs";

// tulis ujimu di sini
