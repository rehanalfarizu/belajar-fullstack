/*
  Node.js Bab 12 · Level 1: Uji fungsi denda

  Tulis uji untuk hitungDenda(hari, jenis) (import dari ./denda.mjs). Spesifikasinya: tarif
  mahasiswa Rp1.000/hari (bawaan), dosen Rp500/hari; denda paling banyak Rp20.000 untuk semua
  jenis; hari 0 atau negatif → 0; hari bukan bilangan bulat → melempar error; jenis selain dua
  itu → melempar error. Ujimu harus lulus di versi asli dan gagal di 7 versi salah.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-12-menguji-api/latihan/01-denda.uji.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { test } from "node:test";
import assert from "node:assert/strict";
import { hitungDenda } from "./denda.mjs";

// tulis ujimu di sini
