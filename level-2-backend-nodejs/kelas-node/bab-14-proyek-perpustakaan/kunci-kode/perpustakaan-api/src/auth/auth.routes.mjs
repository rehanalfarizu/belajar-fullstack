import express from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { pool } from "../bersama/db.mjs";
import { ErrorHttp } from "../bersama/error.mjs";
import { cocokkanPassword } from "../bersama/password.mjs";
import { validasi } from "../bersama/validasi.mjs";
import { buatRepoPengguna } from "./pengguna.repository.mjs";
import { wajibLogin } from "./auth.middleware.mjs";

const DUA_JAM = 2 * 60 * 60;
const skemaLogin = z.object({
  email: z.string().trim().toLowerCase(),
  password: z.string(),
});

export function buatRuteAuth() {
  const rute = express.Router();
  const repo = buatRepoPengguna(pool);

  rute.post("/login", validasi({ body: skemaLogin }), async (req, res) => {
    const { email, password } = req.valid.body;
    const p = await repo.cariEmail(email);
    if (!p || !(await cocokkanPassword(password, p.hash_password))) {
      throw new ErrorHttp(401, "Email atau password salah");
    }
    const token = jwt.sign({ sub: String(p.id), peran: p.peran }, process.env.JWT_SECRET, { expiresIn: DUA_JAM });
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
