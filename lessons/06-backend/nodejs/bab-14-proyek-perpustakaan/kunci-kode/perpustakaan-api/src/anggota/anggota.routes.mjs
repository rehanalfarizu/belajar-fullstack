// Fitur anggota belum punya aturan bisnis, jadi rute memanggil repository langsung (bab 13.5).
import express from "express";
import { z } from "zod";
import { pool } from "../bersama/db.mjs";
import { ErrorHttp } from "../bersama/error.mjs";
import { validasi } from "../bersama/validasi.mjs";
import { wajibLogin, izinkan } from "../auth/auth.middleware.mjs";
import { buatRepoAnggota } from "./anggota.repository.mjs";

const skemaAnggota = z.object({
  nama: z.string().trim().min(3),
  nim: z.string().regex(/^\d{2}\.\d{2}\.\d{4}$/, "format NIM salah"),
  prodi: z.enum(["Informatika", "Sistem Informasi", "Teknik Komputer"]),
});

export function buatRuteAnggota() {
  const rute = express.Router();
  const repo = buatRepoAnggota(pool);
  rute.use(wajibLogin, izinkan("petugas"));

  rute.get("/", async (req, res) => res.json(await repo.semua()));

  rute.post("/", validasi({ body: skemaAnggota }), async (req, res) => {
    try {
      res.status(201).json(await repo.tambah(req.valid.body));
    } catch (error) {
      if (error.code === "23505") throw new ErrorHttp(409, "NIM sudah terdaftar");
      throw error;
    }
  });

  return rute;
}
