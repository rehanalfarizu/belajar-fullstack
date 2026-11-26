import express from "express";
import { z } from "zod";
import { readFileSync } from "node:fs";

const buku = JSON.parse(readFileSync(new URL("./buku.json", import.meta.url), "utf8"));

function kirim400(res, error) {
  res.status(400).json({
    error: "Data tidak valid",
    detail: error.issues.map((m) => ({ field: m.path.join("."), pesan: m.message })),
  });
}

export function validasiQuery(skema) {
  return (req, res, next) => {
    const hasil = skema.safeParse(req.query);
    if (!hasil.success) return kirim400(res, hasil.error);
    res.locals.query = hasil.data;
    next();
  };
}

function validasiParams(skema) {
  return (req, res, next) => {
    const hasil = skema.safeParse(req.params);
    if (!hasil.success) return kirim400(res, hasil.error);
    res.locals.params = hasil.data;
    next();
  };
}

const skemaKatalog = z
  .object({
    halaman: z.coerce.number().int().min(1).default(1),
    per: z.coerce.number().int().min(1).max(20).default(5),
    kategori: z.enum(["fiksi", "nonfiksi", "teknologi"]).optional(),
    tahunMin: z.coerce.number().int().optional(),
    tahunMax: z.coerce.number().int().optional(),
  })
  .refine((q) => q.tahunMin === undefined || q.tahunMax === undefined || q.tahunMin <= q.tahunMax, {
    message: "tahunMin tidak boleh lebih besar dari tahunMax",
    path: ["tahunMin"],
  });

export const app = express();

app.get("/buku", validasiQuery(skemaKatalog), (req, res) => {
  const { halaman, per, kategori, tahunMin, tahunMax } = res.locals.query;
  const cocok = buku
    .filter((b) => !kategori || b.kategori === kategori)
    .filter((b) => tahunMin === undefined || b.tahun >= tahunMin)
    .filter((b) => tahunMax === undefined || b.tahun <= tahunMax)
    .toSorted((a, b) => a.judul.localeCompare(b.judul));
  const awal = (halaman - 1) * per;
  res.json({ data: cocok.slice(awal, awal + per), total: cocok.length });
});

app.get("/buku/:id", validasiParams(z.object({ id: z.coerce.number().int().positive() })), (req, res) => {
  const satu = buku.find((b) => b.id === res.locals.params.id);
  if (!satu) return res.status(404).json({ error: "Buku tidak ditemukan" });
  res.json(satu);
});
