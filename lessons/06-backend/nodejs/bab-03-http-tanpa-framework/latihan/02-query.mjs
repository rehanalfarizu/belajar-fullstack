/*
  Node.js Bab 3 · Level 2: Filter lewat query

  buatServer() dengan data buku di file. GET /buku mengembalikan semua buku, GET
  /buku?kategori=fiksi hanya kategori itu, GET /buku?tersedia=1 hanya yang stoknya > 0, dan
  keduanya bisa digabung. GET /buku?kategori=komik (kategori tidak dikenal) menjawab 400 {
  "error": "Kategori tidak dikenal" }.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-03-http-tanpa-framework/latihan/02-query.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import http from "node:http";

const buku = [
  { id: 1, judul: "Laskar Pelangi", kategori: "fiksi", stok: 3 },
  { id: 2, judul: "Sang Pemimpi", kategori: "fiksi", stok: 0 },
  { id: 3, judul: "Sapiens", kategori: "nonfiksi", stok: 2 },
];
const KATEGORI = ["fiksi", "nonfiksi", "teknologi"];

export function buatServer() {
}
