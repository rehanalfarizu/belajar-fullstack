/*
  Node.js Bab 9 · Level 3: Pinjam dan kembalikan dengan transaksi

  Export app dengan POST /peminjaman (body { anggotaId, bukuId }) dan POST
  /peminjaman/:id/kembali. Pinjam, dalam satu transaksi: anggota tidak ada → 404 { "error":
  "Anggota tidak ditemukan" }; buku tidak ada → 404 { "error": "Buku tidak ditemukan" };
  anggota sudah punya 3 pinjaman aktif → 409 { "error": "Batas pinjam tercapai" }; stok 0 →
  409 { "error": "Stok habis" }; berhasil → 201 { id, anggotaId, bukuId, tanggalPinjam,
  jatuhTempo } dengan jatuh tempo 7 hari setelah CURRENT_DATE. Kembali: tidak ada → 404; sudah
  dikembalikan → 409 { "error": "Sudah dikembalikan" }; berhasil → 200 { id, tanggalKembali,
  terlambatHari } dan stok bertambah 1. Setiap kegagalan tidak boleh mengubah stok. Uji juga
  mengirim 5 permintaan pinjam bersamaan untuk buku berstok 2: tepat 2 yang boleh berhasil.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-09-node-dan-postgresql/latihan/03-pinjam.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import express from "express";
import { z } from "zod";
import { pool } from "./db.mjs";

export const app = express();
app.use(express.json());
