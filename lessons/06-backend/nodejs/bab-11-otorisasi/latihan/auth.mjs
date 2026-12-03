// Middleware login yang sudah jadi (versi lengkap dari bab 10 Level 3).
import jwt from "jsonwebtoken";
import { pool } from "./db.mjs";

export async function wajibLogin(req, res, next) {
  const header = req.get("authorization");
  const token = req.cookies?.token ?? (header?.startsWith("Bearer ") ? header.slice(7) : undefined);
  if (!token) return res.status(401).json({ error: "Belum login" });

  let isi;
  try {
    isi = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
  } catch (error) {
    const pesan = error.name === "TokenExpiredError" ? "Sesi berakhir, silakan login lagi" : "Belum login";
    return res.status(401).json({ error: pesan });
  }

  const { rows: [p] } = await pool.query(
    "SELECT id, nama, peran, anggota_id FROM pengguna WHERE id = $1",
    [Number(isi.sub)],
  );
  if (!p) return res.status(401).json({ error: "Belum login" });
  req.pengguna = { id: p.id, nama: p.nama, peran: p.peran, anggotaId: p.anggota_id };
  next();
}
