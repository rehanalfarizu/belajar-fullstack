/*
  Node.js Bab 5 · Level 3: Pembatas laju (rate limiter)

  Export fungsi batasi({ maks, jendelaMs }) yang mengembalikan middleware. Setiap alamat IP
  (req.ip) boleh melakukan paling banyak maks request dalam satu jendela waktu. Request
  berikutnya dijawab 429 { "error": "Terlalu banyak permintaan" } dengan header Retry-After
  berisi sisa detik (dibulatkan ke atas). Setelah jendela berakhir, hitungan mulai dari nol.
  Setiap respons yang lolos diberi header X-RateLimit-Remaining. Export juga app yang memasang
  batasi({ maks: 3, jendelaMs: 1000 }) di POST /login saja (/login menjawab { ok: true }).
  Kenapa justru rute login yang paling perlu dibatasi?

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-05-middleware-dan-error/latihan/03-batasi.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import express from "express";

export function batasi({ maks, jendelaMs }) {
}

export const app = express();
