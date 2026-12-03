/*
  Node.js Bab 2 · Level 2: Penyimpanan catatan di file JSON

  Export muat(lokasi) yang mengembalikan array catatan dari file JSON, atau [] kalau file
  belum ada (ENOENT). Error lain dilempar ulang. Export juga tambah(lokasi, teks) yang memuat,
  menambah { teks, waktu: new Date().toISOString() }, menyimpan dengan JSON.stringify(data,
  null, 2), lalu mengembalikan jumlah catatan.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-02-file-path-dan-env/latihan/02-catatan.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { readFile, writeFile } from "node:fs/promises";

export async function muat(lokasi) {
}

export async function tambah(lokasi, teks) {
}
