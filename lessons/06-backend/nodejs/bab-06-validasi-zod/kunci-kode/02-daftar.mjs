import express from "express";
import { z } from "zod";
import { skemaAnggota } from "./01-skema-anggota.mjs";

export function validasi(skema) {
  return (req, res, next) => {
    const hasil = skema.safeParse(req.body);
    if (!hasil.success) {
      return res.status(400).json({
        error: "Data tidak valid",
        detail: hasil.error.issues.map((m) => ({ field: m.path.join("."), pesan: m.message })),
      });
    }
    req.body = hasil.data;
    next();
  };
}

export const app = express();
app.use(express.json());

const anggota = [];
let idBerikut = 1;

const skemaUbah = skemaAnggota.partial().refine((d) => Object.keys(d).length > 0, "tidak ada yang diubah");

app.post("/anggota", validasi(skemaAnggota), (req, res) => {
  if (anggota.some((a) => a.nim === req.body.nim)) {
    return res.status(409).json({ error: "NIM sudah terdaftar" });
  }
  const baru = { id: idBerikut++, ...req.body };
  anggota.push(baru);
  res.status(201).json(baru);
});

app.patch("/anggota/:id", validasi(skemaUbah), (req, res) => {
  const satu = anggota.find((a) => a.id === Number(req.params.id));
  if (!satu) return res.status(404).json({ error: "Anggota tidak ditemukan" });
  if (req.body.nim && anggota.some((a) => a.nim === req.body.nim && a !== satu)) {
    return res.status(409).json({ error: "NIM sudah terdaftar" });
  }
  Object.assign(satu, req.body);
  res.json(satu);
});
