// Lapisan ROUTES (controller): HTTP saja. Baca request, validasi, panggil layanan, kirim response.
import express from "express";
import { z } from "zod";

const skemaQuery = z.object({ kategori: z.enum(["fiksi", "nonfiksi", "teknologi"]).optional() });
const skemaId = z.coerce.number().int().positive();

export function buatRuteBuku(layananBuku) {
  const rute = express.Router();

  rute.get("/", async (req, res) => {
    const { kategori } = skemaQuery.parse(req.query);
    res.json(await layananBuku.daftar(kategori));
  });

  rute.get("/:id", async (req, res) => {
    res.json(await layananBuku.detail(skemaId.parse(req.params.id)));
  });

  return rute;
}
