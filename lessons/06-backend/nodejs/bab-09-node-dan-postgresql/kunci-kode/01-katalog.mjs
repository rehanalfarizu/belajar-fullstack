import express from "express";
import { pool } from "./db.mjs";

export const app = express();

const KATEGORI = ["fiksi", "nonfiksi", "teknologi"];
const KOLOM = "id, judul, penulis, kategori, tahun, stok";

app.get("/buku", async (req, res) => {
  const { kategori } = req.query;
  if (kategori === undefined) {
    const { rows } = await pool.query(`SELECT ${KOLOM} FROM buku ORDER BY judul`);
    return res.json(rows);
  }
  if (!KATEGORI.includes(kategori)) {
    return res.status(400).json({ error: "Kategori tidak dikenal" });
  }
  const { rows } = await pool.query(`SELECT ${KOLOM} FROM buku WHERE kategori = $1 ORDER BY judul`, [kategori]);
  res.json(rows);
});

app.get("/buku/:id", async (req, res) => {
  const { rows: [satu] } = await pool.query(`SELECT ${KOLOM} FROM buku WHERE id = $1`, [Number(req.params.id)]);
  if (!satu) return res.status(404).json({ error: "Buku tidak ditemukan" });
  res.json(satu);
});
