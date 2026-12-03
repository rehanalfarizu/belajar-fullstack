/*
  Node.js Bab 6 · Level 1: Skema anggota

  Export skemaAnggota: nama string, di-trim, minimal 3 karakter (pesan "nama minimal 3
  huruf"); nim berformat 22.11.0001 (dua angka, titik, dua angka, titik, empat angka; pesan
  "format NIM salah"); prodi salah satu dari Informatika, Sistem Informasi, Teknik Komputer;
  email opsional, harus email valid (z.email()).

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-06-validasi-zod/latihan/01-skema-anggota.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import { z } from "zod";

export const skemaAnggota = z.object({
});
