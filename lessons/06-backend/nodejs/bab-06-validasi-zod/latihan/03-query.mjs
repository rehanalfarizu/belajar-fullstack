/*
  Node.js Bab 6 · Level 3: Validasi query dan parameter

  Tulis ulang katalog bab 4 Level 3 memakai Zod. Export validasiQuery(skema) yang menyimpan
  hasil di res.locals.query (ingat: req.query tidak bisa diganti di Express 5) dan app dengan
  GET /buku. Skema query: halaman (coerce, int, ≥1, bawaan 1), per (coerce, int, 1–20, bawaan
  5), kategori (enum, opsional), tahunMin dan tahunMax (coerce, int, opsional) dengan aturan
  tahunMin ≤ tahunMax kalau keduanya ada (pesan "tahunMin tidak boleh lebih besar dari
  tahunMax", field tahunMin). Respons { data, total }, diurutkan berdasarkan judul. Query
  salah → 400 seperti Level 2. Tambahkan juga GET /buku/:id dengan
  z.coerce.number().int().positive() untuk id: /buku/abc → 400, /buku/99 → 404.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-06-validasi-zod/latihan/03-query.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import express from "express";
import { z } from "zod";
import { readFileSync } from "node:fs";

const buku = JSON.parse(readFileSync(new URL("./buku.json", import.meta.url), "utf8"));

export function validasiQuery(skema) {
}

export const app = express();
