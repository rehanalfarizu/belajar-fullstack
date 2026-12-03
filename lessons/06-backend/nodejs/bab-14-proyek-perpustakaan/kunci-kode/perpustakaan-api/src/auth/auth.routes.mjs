import express from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { pool } from "../bersama/db.mjs";
import { ErrorHttp } from "../bersama/error.mjs";
import { batasi } from "../bersama/batasi.mjs";
import { cocokkanPassword, hashPassword } from "../bersama/password.mjs";
import { validasi } from "../bersama/validasi.mjs";
import { buatRepoPengguna } from "./pengguna.repository.mjs";
import { wajibLogin } from "./auth.middleware.mjs";

const DUA_JAM = 2 * 60 * 60;
const skemaLogin = z.object({
  email: z.string().trim().toLowerCase(),
  password: z.string(),
});

// Dibuat sekali saat modul dimuat. Dipakai kalau email tidak terdaftar, supaya pemeriksaan password
// tetap dijalankan dan waktu respons tidak membocorkan email mana yang terdaftar.
const HASH_PALSU = await hashPassword("password-palsu-untuk-menyamakan-waktu");

export function buatRuteAuth() {
  const rute = express.Router();
  const repo = buatRepoPengguna(pool);

  // 5 percobaan per 15 menit untuk pasangan IP + email. Dibuat di dalam fungsi, jadi setiap app punya
  // hitungan sendiri (uji tidak saling mengganggu).
  const batasiLogin = batasi({
    maks: 5,
    jendelaMs: 15 * 60 * 1000,
    kunci: (req) => `${req.ip}|${req.valid.body.email}`,
  });

  rute.post("/login", validasi({ body: skemaLogin }), batasiLogin, async (req, res) => {
    const { email, password } = req.valid.body;
    const p = await repo.cariEmail(email);
    const cocok = await cocokkanPassword(password, p ? p.hash_password : HASH_PALSU);
    if (!p || !cocok) {
      throw new ErrorHttp(401, "Email atau password salah");
    }
    const token = jwt.sign({ sub: String(p.id), peran: p.peran }, process.env.JWT_SECRET, {
      algorithm: "HS256",
      expiresIn: DUA_JAM,
    });
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: DUA_JAM * 1000,
    });
    res.json({ id: p.id, nama: p.nama, peran: p.peran });
  });

  rute.post("/logout", (req, res) => {
    res.clearCookie("token");
    res.status(204).end();
  });

  rute.get("/saya", wajibLogin, (req, res) => res.json(req.pengguna));

  return rute;
}
