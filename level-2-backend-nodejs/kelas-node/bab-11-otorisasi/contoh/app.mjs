import express from "express";
import cookieParser from "cookie-parser";
import { pool } from "./db.mjs";
import { wajibLogin } from "./auth.mjs";

export const app = express();
app.use(cookieParser());

function izinkan(...peranBoleh) {
  return (req, res, next) => {
    if (!peranBoleh.includes(req.pengguna.peran)) {
      return res.status(403).json({ error: "Tidak punya akses" });
    }
    next();
  };
}

// Hanya petugas
app.get("/laporan/stok", wajibLogin, izinkan("petugas"), async (req, res) => {
  const { rows } = await pool.query("SELECT kategori, sum(stok)::int AS stok FROM buku GROUP BY kategori ORDER BY kategori");
  res.json(rows);
});

// Siapa pun yang login, tapi hanya melihat miliknya sendiri
app.get("/peminjaman/saya", wajibLogin, async (req, res) => {
  const { rows } = await pool.query(
    `SELECT p.id, b.judul FROM peminjaman p JOIN buku b ON b.id = p.buku_id
     WHERE p.anggota_id = $1 ORDER BY p.id`,
    [req.pengguna.anggotaId],
  );
  res.json(rows);
});
