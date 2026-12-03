import express from "express";
import cookieParser from "cookie-parser";
import { z } from "zod";
import { pool } from "./db.mjs";
import { wajibLogin } from "./auth.mjs";

export const app = express();
app.use(express.json());
app.use(cookieParser());

const skemaBaru = z.object({
  nilai: z.number().int().min(1).max(5),
  komentar: z.string().trim().max(500).optional(),
});
const skemaUbah = skemaBaru.partial();

const keJson = (u) => ({ id: u.id, bukuId: u.buku_id, nilai: u.nilai, komentar: u.komentar });

async function ambilUlasan(id) {
  const { rows: [u] } = await pool.query("SELECT * FROM ulasan WHERE id = $1", [Number(id)]);
  return u;
}

app.get("/buku/:id/ulasan", async (req, res) => {
  const { rows } = await pool.query(
    `SELECT u.id, a.nama, u.nilai, u.komentar FROM ulasan u
     JOIN anggota a ON a.id = u.anggota_id WHERE u.buku_id = $1 ORDER BY u.id`,
    [Number(req.params.id)],
  );
  res.json(rows);
});

app.post("/buku/:id/ulasan", wajibLogin, async (req, res) => {
  if (req.pengguna.peran !== "anggota" || !req.pengguna.anggotaId) {
    return res.status(403).json({ error: "Hanya anggota yang bisa mengulas" });
  }
  const hasil = skemaBaru.safeParse(req.body);
  if (!hasil.success) return res.status(400).json({ error: "Data tidak valid" });
  const { nilai, komentar = null } = hasil.data;
  try {
    const { rows: [u] } = await pool.query(
      "INSERT INTO ulasan (anggota_id, buku_id, nilai, komentar) VALUES ($1, $2, $3, $4) RETURNING *",
      [req.pengguna.anggotaId, Number(req.params.id), nilai, komentar],
    );
    res.status(201).json(keJson(u));
  } catch (error) {
    if (error.code === "23505") return res.status(409).json({ error: "Sudah pernah mengulas buku ini" });
    if (error.code === "23503") return res.status(404).json({ error: "Buku tidak ditemukan" });
    throw error;
  }
});

app.patch("/ulasan/:id", wajibLogin, async (req, res) => {
  const u = await ambilUlasan(req.params.id);
  if (!u) return res.status(404).json({ error: "Ulasan tidak ditemukan" });
  if (u.anggota_id !== req.pengguna.anggotaId) {
    return res.status(403).json({ error: "Bukan ulasan milikmu" });
  }
  const hasil = skemaUbah.safeParse(req.body);
  if (!hasil.success) return res.status(400).json({ error: "Data tidak valid" });
  const baru = { nilai: u.nilai, komentar: u.komentar, ...hasil.data };
  const { rows: [diubah] } = await pool.query(
    "UPDATE ulasan SET nilai = $1, komentar = $2 WHERE id = $3 RETURNING *",
    [baru.nilai, baru.komentar, u.id],
  );
  res.json(keJson(diubah));
});

app.delete("/ulasan/:id", wajibLogin, async (req, res) => {
  const u = await ambilUlasan(req.params.id);
  if (!u) return res.status(404).json({ error: "Ulasan tidak ditemukan" });
  const pemilik = u.anggota_id === req.pengguna.anggotaId;
  if (!pemilik && req.pengguna.peran !== "petugas") {
    return res.status(403).json({ error: "Bukan ulasan milikmu" });
  }
  await pool.query("DELETE FROM ulasan WHERE id = $1", [u.id]);
  res.status(204).end();
});
