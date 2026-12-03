/*
  Node.js Bab 3 · Level 3: Membaca body POST

  POST /catatan menerima body JSON { "teks": "..." }, menyimpannya di array, dan menjawab 201
  dengan { id, teks } (id mulai 1). GET /catatan mengembalikan semua. Body yang bukan JSON
  valid → 400 { "error": "Body harus JSON" }. teks kosong atau bukan string → 400 { "error":
  "teks wajib diisi" }. Body dibaca dengan for await (const potongan of req). Cari tahu
  sendiri kenapa body datang dalam potongan.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-03-http-tanpa-framework/latihan/03-body.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import http from "node:http";

export function buatServer() {
  const catatan = [];
}
