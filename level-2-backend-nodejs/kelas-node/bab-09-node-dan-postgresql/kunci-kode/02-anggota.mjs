import express from "express";
import { z } from "zod";
import { pool } from "./db.mjs";

export const app = express();
app.use(express.json());

const skemaAnggota = z.object({
  nama: z.string().trim().min(3),
  nim: z.string().regex(/^\d{2}\.\d{2}\.\d{4}$/),
  prodi: z.enum(["Informatika", "Sistem Informasi", "Teknik Komputer"]),
});

app.post("/anggota", async (req, res) => {
  const hasil = skemaAnggota.safeParse(req.body);
  if (!hasil.success) return res.status(400).json({ error: "Data tidak valid" });
  const { nama, nim, prodi } = hasil.data;
  try {
    const { rows: [baru] } = await pool.query(
      "INSERT INTO anggota (nama, nim, prodi) VALUES ($1, $2, $3) RETURNING id, nama, nim, prodi",
      [nama, nim, prodi],
    );
    res.status(201).json(baru);
  } catch (error) {
    if (error.code === "23505") return res.status(409).json({ error: "NIM sudah terdaftar" });
    throw error;
  }
});

app.delete("/anggota/:id", async (req, res) => {
  try {
    const { rowCount } = await pool.query("DELETE FROM anggota WHERE id = $1", [req.params.id]);
    if (rowCount === 0) return res.status(404).json({ error: "Anggota tidak ditemukan" });
    res.status(204).end();
  } catch (error) {
    if (error.code === "23503") {
      return res.status(409).json({ error: "Anggota masih punya riwayat peminjaman" });
    }
    throw error;
  }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Terjadi kesalahan di server" });
});
