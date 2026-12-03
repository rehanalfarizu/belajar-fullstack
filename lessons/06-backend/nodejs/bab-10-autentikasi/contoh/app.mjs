import express from "express";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import { pool } from "./db.mjs";
import { cocokkanPassword } from "./password.mjs";

export const app = express();
app.use(express.json());
app.use(cookieParser());

const DUA_JAM = 2 * 60 * 60 * 1000;

app.post("/auth/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  const { rows: [p] } = await pool.query(
    "SELECT id, nama, peran, hash_password FROM pengguna WHERE email = $1",
    [String(email ?? "").toLowerCase()],
  );
  if (!p || !(await cocokkanPassword(String(password ?? ""), p.hash_password))) {
    return res.status(401).json({ error: "Email atau password salah" });
  }
  const token = jwt.sign({ sub: String(p.id), peran: p.peran }, process.env.JWT_SECRET, { algorithm: "HS256", expiresIn: "2h" });
  res.cookie("token", token, {
    httpOnly: true,                                   // tidak bisa dibaca JavaScript di browser
    sameSite: "lax",                                  // tidak dikirim dari form situs lain
    secure: process.env.NODE_ENV === "production",    // hanya lewat HTTPS di server sungguhan
    maxAge: DUA_JAM,
  });
  res.json({ id: p.id, nama: p.nama, peran: p.peran });
});

function wajibLogin(req, res, next) {
  try {
    const isi = jwt.verify(req.cookies.token ?? "", process.env.JWT_SECRET, { algorithms: ["HS256"] });
    req.pengguna = { id: Number(isi.sub), peran: isi.peran };
    next();
  } catch {
    res.status(401).json({ error: "Belum login" });
  }
}

app.get("/auth/saya", wajibLogin, (req, res) => {
  res.json(req.pengguna);
});

app.post("/auth/logout", (req, res) => {
  res.clearCookie("token");
  res.status(204).end();
});
