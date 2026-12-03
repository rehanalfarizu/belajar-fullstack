import express from "express";
import { pool } from "../bersama/db.mjs";
import { wajibLogin, izinkan } from "../auth/auth.middleware.mjs";

export function buatRuteLaporan() {
  const rute = express.Router();
  rute.use(wajibLogin, izinkan("petugas"));

  rute.get("/ringkasan", async (req, res) => {
    const { rows: [r] } = await pool.query(`
      SELECT
        (SELECT count(*)::int FROM buku) AS judul,
        (SELECT coalesce(sum(stok), 0)::int FROM buku) AS stok,
        (SELECT count(*)::int FROM peminjaman WHERE tanggal_kembali IS NULL) AS dipinjam,
        (SELECT count(*)::int FROM peminjaman WHERE tanggal_kembali IS NULL AND jatuh_tempo < CURRENT_DATE) AS terlambat,
        (SELECT count(*)::int FROM anggota) AS anggota`);
    res.json(r);
  });

  return rute;
}
