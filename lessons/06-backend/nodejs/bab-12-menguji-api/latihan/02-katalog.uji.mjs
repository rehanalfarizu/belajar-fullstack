/*
  Node.js Bab 12 · Level 2: Uji API katalog

  Tulis uji HTTP untuk buatApp() dari ./katalog.mjs (pakai jalankan dari ../../alat/uji-
  http.mjs; buat app baru di setiap uji yang mengubah data). Data awal: buku 1 Laskar Pelangi
  (fiksi), 2 Sapiens (nonfiksi), 3 Clean Code (teknologi). Spesifikasi: GET /buku → 200 semua;
  ?kategori= menyaring, kategori tidak dikenal → 400; GET /buku/:id → 200 atau 404 { error };
  POST /buku { judul, kategori } → 201 dengan id baru (id dari body diabaikan); judul kosong
  atau kategori salah → 400. Harus menangkap 6 versi salah.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-12-menguji-api/latihan/02-katalog.uji.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { test } from "node:test";
import assert from "node:assert/strict";
import { jalankan } from "../../alat/uji-http.mjs";
import { buatApp } from "./katalog.mjs";

// tulis ujimu di sini
