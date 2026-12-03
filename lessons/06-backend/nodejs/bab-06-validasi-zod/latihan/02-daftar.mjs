/*
  Node.js Bab 6 · Level 2: Middleware validasi dan NIM unik

  Export validasi(skema) (middleware seperti di materi, respons 400 { error: "Data tidak
  valid", detail: [{ field, pesan }] }) dan app dengan POST /anggota yang memakai skemaAnggota
  dari Level 1. NIM yang sudah terdaftar → 409 { "error": "NIM sudah terdaftar" }. Berhasil →
  201 dengan { id, ...data }. Tambahkan juga PATCH /anggota/:id dengan skema
  skemaAnggota.partial() (semua field opsional), tapi body kosong {} → 400 dengan field "" dan
  pesan "tidak ada yang diubah" (pakai .refine).

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-06-validasi-zod/latihan/02-daftar.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import express from "express";
import { z } from "zod";
import { skemaAnggota } from "./01-skema-anggota.mjs";

export function validasi(skema) {
}

export const app = express();
app.use(express.json());
