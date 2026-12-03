import express from "express";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import { pool } from "./db.mjs";

function ambilToken(req) {
  if (req.cookies?.token) return req.cookies.token;
  const header = req.get("authorization");
  return header?.startsWith("Bearer ") ? header.slice(7) : undefined;
}

export async function wajibLogin(req, res, next) {
  const token = ambilToken(req);
  if (!token) return res.status(401).json({ error: "Belum login" });

  let isi;
  try {
    isi = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ error: "Sesi berakhir, silakan login lagi" });
    }
    return res.status(401).json({ error: "Belum login" });
  }

  const { rows: [p] } = await pool.query(
    "SELECT id, nama, peran, anggota_id FROM pengguna WHERE id = $1",
    [Number(isi.sub)],
  );
  if (!p) return res.status(401).json({ error: "Belum login" });

  req.pengguna = { id: p.id, nama: p.nama, peran: p.peran, anggotaId: p.anggota_id };
  next();
}

export const app = express();
app.use(cookieParser());

app.get("/auth/saya", wajibLogin, (req, res) => {
  res.json(req.pengguna);
});

app.post("/auth/logout", (req, res) => {
  res.clearCookie("token");
  res.status(204).end();
});
