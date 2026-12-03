/*
  Node.js Bab 5 · Level 2: Kunci API untuk rute admin

  Buat middleware wajibKunciApi yang memeriksa header x-api-key. Kalau tidak ada atau tidak
  sama dengan process.env.KUNCI_API (bawaan "kunci-latihan"), jawab 401 { "error": "Kunci API
  salah" }. Pasang hanya di router /admin memakai express.Router(). GET /katalog tetap
  terbuka. Router admin punya GET /admin/statistik → { "buku": 12, "anggota": 6 }.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-05-middleware-dan-error/latihan/02-kunci-api.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import express from "express";

export const app = express();

app.get("/katalog", (req, res) => res.json({ judul: 12 }));

// buat wajibKunciApi dan router admin di sini
