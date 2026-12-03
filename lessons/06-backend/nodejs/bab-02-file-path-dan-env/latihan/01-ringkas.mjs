/*
  Node.js Bab 2 · Level 1: Ringkasan katalog dari file

  Export fungsi async ringkasKatalog(lokasiFile) yang membaca file JSON berisi array buku {
  judul, stok } dan mengembalikan { judul: <jumlah judul>, stok: <total stok>, habis: [<judul
  stok 0>] }.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-02-file-path-dan-env/latihan/01-ringkas.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { readFile } from "node:fs/promises";

export async function ringkasKatalog(lokasiFile) {
}
