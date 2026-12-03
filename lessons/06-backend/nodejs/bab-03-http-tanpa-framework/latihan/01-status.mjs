/*
  Node.js Bab 3 · Level 1: Rute status

  Export fungsi buatServer() yang mengembalikan server dari http.createServer (tanpa listen).
  GET /status menjawab 200 JSON { "status": "ok", "waktu": <ISO string> }. Alamat lain 404
  JSON { "error": "Alamat tidak dikenal" }.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-03-http-tanpa-framework/latihan/01-status.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import http from "node:http";

export function buatServer() {
}
