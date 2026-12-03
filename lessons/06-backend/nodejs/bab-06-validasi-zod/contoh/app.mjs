import express from "express";
import { z } from "zod";

export const app = express();
app.use(express.json());

function validasi(skema) {
  return (req, res, next) => {
    const hasil = skema.safeParse(req.body);
    if (!hasil.success) {
      return res.status(400).json({
        error: "Data tidak valid",
        detail: hasil.error.issues.map((m) => ({ field: m.path.join("."), pesan: m.message })),
      });
    }
    req.body = hasil.data;     // pakai data yang sudah bersih
    next();
  };
}

const skemaBuku = z.object({
  judul: z.string().trim().min(1, "judul wajib diisi"),
  stok: z.number().int().min(0).default(0),
});

const buku = [];

app.post("/buku", validasi(skemaBuku), (req, res) => {
  const baru = { id: buku.length + 1, ...req.body };
  buku.push(baru);
  res.status(201).json(baru);
});
