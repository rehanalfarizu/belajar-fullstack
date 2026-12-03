/*
  Node.js Bab 4 · Level 2: CRUD catatan lengkap

  Export app dengan CRUD /catatan. Catatan berbentuk { id, judul, isi }, id mulai 1 dan tidak
  pernah dipakai ulang walau ada yang dihapus. Aturan: POST → 201; GET /catatan/:id, PUT,
  DELETE → 404 { "error": "Catatan tidak ditemukan" } kalau tidak ada; PUT mengganti judul dan
  isi (isi yang tidak dikirim menjadi ""); DELETE → 204. POST/PUT tanpa judul (atau judul
  hanya spasi) → 400 { "error": "judul wajib diisi" }. Field lain di body (misalnya id)
  diabaikan.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-04-express-routing/latihan/02-catatan.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import express from "express";

export const app = express();
app.use(express.json());
