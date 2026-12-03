import express from "express";
import { z } from "zod";
import { pool } from "../bersama/db.mjs";
import { validasi } from "../bersama/validasi.mjs";
import { paramId } from "../bersama/skema.mjs";
import { wajibLogin, izinkan } from "../auth/auth.middleware.mjs";
import { buatLayananPeminjaman } from "./peminjaman.service.mjs";

const id = z.number().int().positive().max(2147483647);
const skemaPinjam = z.object({ anggotaId: id.optional(), bukuId: id });
const skemaQuery = z.object({ status: z.enum(["dipinjam", "terlambat", "selesai"]).optional() });

export function buatRutePeminjaman() {
  const rute = express.Router();
  const layanan = buatLayananPeminjaman({ pool });
  rute.use(wajibLogin);

  rute.get("/", validasi({ query: skemaQuery }), async (req, res) => {
    res.json(await layanan.daftar(req.pengguna, req.valid.query.status));
  });

  rute.get("/:id", validasi({ params: paramId }), async (req, res) => {
    res.json(await layanan.detail(req.pengguna, req.valid.params.id));
  });

  rute.post("/", validasi({ body: skemaPinjam }), async (req, res) => {
    res.status(201).json(await layanan.pinjam(req.pengguna, req.valid.body));
  });

  rute.post("/:id/kembali", izinkan("petugas"), validasi({ params: paramId }), async (req, res) => {
    res.json(await layanan.kembali(req.valid.params.id));
  });

  return rute;
}
