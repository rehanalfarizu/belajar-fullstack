/*
  Node.js Bab 13 · Level 3: App dengan layanan palsu

  Export buatApp({ layananPeminjaman }). Rute: GET /kesehatan → { "status": "ok" }; POST
  /peminjaman body { anggotaId, bukuId } (bilangan bulat positif; salah → 400 { "error": "Data
  tidak valid" }) memanggil layananPeminjaman.pinjam(anggotaId, bukuId) dan menjawab 201
  dengan hasilnya. Penangan error: ErrorHttp → status dan pesannya; body bukan JSON → 400;
  alamat tidak dikenal → 404 JSON; error lain → 500 { "error": "Terjadi kesalahan di server"
  }. Uji memakai layanan palsu, tanpa database.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-13-struktur-proyek/latihan/03-app.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import express from "express";
import { z } from "zod";
import { ErrorHttp } from "./error.mjs";

export function buatApp({ layananPeminjaman }) {
  const app = express();
  return app;
}
