import express from "express";
import cookieParser from "cookie-parser";
import { pool } from "./db.mjs";
import { wajibLogin } from "./auth.mjs";
import { izinkan } from "./01-izinkan.mjs";

export const app = express();
app.use(cookieParser());

const PILIH = `
  SELECT p.id, a.nama AS anggota, b.judul, p.tanggal_pinjam, p.jatuh_tempo, p.tanggal_kembali
  FROM peminjaman p
  JOIN anggota a ON a.id = p.anggota_id
  JOIN buku b ON b.id = p.buku_id`;

const keJson = (r) => ({
  id: r.id,
  anggota: r.anggota,
  judul: r.judul,
  tanggalPinjam: r.tanggal_pinjam,
  jatuhTempo: r.jatuh_tempo,
  tanggalKembali: r.tanggal_kembali,
});

// Syarat kepemilikan: petugas tanpa syarat, selain itu hanya anggota_id miliknya.
// Pengguna tanpa anggotaId: anggota_id = NULL tidak pernah benar, jadi hasilnya kosong.
function syaratPemilik(pengguna, nomorParam) {
  if (pengguna.peran === "petugas") return { sql: "TRUE", nilai: [] };
  return { sql: `p.anggota_id = $${nomorParam}`, nilai: [pengguna.anggotaId] };
}

app.get("/peminjaman", wajibLogin, async (req, res) => {
  const syarat = syaratPemilik(req.pengguna, 1);
  const { rows } = await pool.query(`${PILIH} WHERE ${syarat.sql} ORDER BY p.id`, syarat.nilai);
  res.json(rows.map(keJson));
});

app.get("/peminjaman/:id", wajibLogin, async (req, res) => {
  const syarat = syaratPemilik(req.pengguna, 2);
  const { rows: [p] } = await pool.query(
    `${PILIH} WHERE p.id = $1 AND ${syarat.sql}`,
    [Number(req.params.id), ...syarat.nilai],
  );
  if (!p) return res.status(404).json({ error: "Peminjaman tidak ditemukan" });
  res.json(keJson(p));
});

app.post("/peminjaman/:id/kembali", wajibLogin, izinkan("petugas"), async (req, res) => {
  const id = Number(req.params.id);
  const { rowCount } = await pool.query(
    "UPDATE peminjaman SET tanggal_kembali = CURRENT_DATE WHERE id = $1 AND tanggal_kembali IS NULL",
    [id],
  );
  if (rowCount === 0) {
    const ada = await pool.query("SELECT 1 FROM peminjaman WHERE id = $1", [id]);
    return ada.rowCount === 0
      ? res.status(404).json({ error: "Peminjaman tidak ditemukan" })
      : res.status(409).json({ error: "Sudah dikembalikan" });
  }
  const { rows: [p] } = await pool.query(`${PILIH} WHERE p.id = $1`, [id]);
  res.json(keJson(p));
});
