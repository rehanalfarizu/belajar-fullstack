import express from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { pool } from "./db.mjs";
import { hashPassword, cocokkanPassword } from "./01-password.mjs";

export const app = express();
app.use(express.json());

const DUA_JAM = 2 * 60 * 60;

const skemaDaftar = z.object({
  email: z.email().transform((e) => e.toLowerCase()),
  nama: z.string().trim().min(3),
  password: z.string().min(8),
});

const skemaLogin = z.object({
  email: z.string().transform((e) => e.toLowerCase()),
  password: z.string(),
});

app.post("/auth/daftar", async (req, res) => {
  const hasil = skemaDaftar.safeParse(req.body);
  if (!hasil.success) return res.status(400).json({ error: "Data tidak valid" });
  const { email, nama, password } = hasil.data;
  try {
    const { rows: [baru] } = await pool.query(
      "INSERT INTO pengguna (email, nama, hash_password) VALUES ($1, $2, $3) RETURNING id, email, nama, peran",
      [email, nama, await hashPassword(password)],
    );
    res.status(201).json(baru);
  } catch (error) {
    if (error.code === "23505") return res.status(409).json({ error: "Email sudah terdaftar" });
    throw error;
  }
});

app.post("/auth/login", async (req, res) => {
  const hasil = skemaLogin.safeParse(req.body);
  if (!hasil.success) return res.status(400).json({ error: "Data tidak valid" });
  const { email, password } = hasil.data;

  const { rows: [p] } = await pool.query(
    "SELECT id, nama, peran, hash_password FROM pengguna WHERE email = $1",
    [email],
  );
  if (!p || !(await cocokkanPassword(password, p.hash_password))) {
    return res.status(401).json({ error: "Email atau password salah" });
  }

  const token = jwt.sign({ sub: String(p.id), peran: p.peran }, process.env.JWT_SECRET, { algorithm: "HS256", expiresIn: DUA_JAM });
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: DUA_JAM * 1000,
  });
  res.json({ id: p.id, nama: p.nama, peran: p.peran });
});
