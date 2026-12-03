import express from "express";
import { z } from "zod";
import { pool } from "../bersama/db.mjs";
import { validasi } from "../bersama/validasi.mjs";
import { KATEGORI, paramId } from "../bersama/skema.mjs";
import { wajibLogin, izinkan } from "../auth/auth.middleware.mjs";
import { buatRepoBuku } from "./buku.repository.mjs";
import { buatLayananBuku } from "./buku.service.mjs";

const skemaQuery = z.object({
  cari: z.string().trim().max(100).optional(),
  kategori: z.enum(KATEGORI).optional(),
  tersedia: z.enum(["true", "false"]).transform((v) => v === "true").optional(),
  halaman: z.coerce.number().int().min(1).default(1),
  per: z.coerce.number().int().min(1).max(50).default(10),
});

const skemaBuku = z.object({
  judul: z.string().trim().min(1).max(200),
  penulis: z.string().trim().min(1).max(200),
  kategori: z.enum(KATEGORI),
  tahun: z.number().int().min(1000).max(2100).nullable().optional(),
  stok: z.number().int().min(0),
});
const skemaUbah = skemaBuku.partial().refine((d) => Object.keys(d).length > 0, "tidak ada yang diubah");

export function buatRuteBuku() {
  const rute = express.Router();
  const layanan = buatLayananBuku({ repoBuku: buatRepoBuku(pool) });
  const khususPetugas = [wajibLogin, izinkan("petugas")];

  rute.get("/", validasi({ query: skemaQuery }), async (req, res) => {
    res.json(await layanan.daftar(req.valid.query));
  });

  rute.get("/:id", validasi({ params: paramId }), async (req, res) => {
    res.json(await layanan.detail(req.valid.params.id));
  });

  rute.post("/", ...khususPetugas, validasi({ body: skemaBuku }), async (req, res) => {
    res.status(201).json(await layanan.tambah(req.valid.body));
  });

  rute.patch("/:id", ...khususPetugas, validasi({ params: paramId, body: skemaUbah }), async (req, res) => {
    res.json(await layanan.ubah(req.valid.params.id, req.valid.body));
  });

  rute.delete("/:id", ...khususPetugas, validasi({ params: paramId }), async (req, res) => {
    await layanan.hapus(req.valid.params.id);
    res.status(204).end();
  });

  return rute;
}
