import express from "express";
import { z } from "zod";
import { ErrorHttp } from "./error.mjs";

const skemaPinjam = z.object({
  anggotaId: z.number().int().positive(),
  bukuId: z.number().int().positive(),
});

export function buatApp({ layananPeminjaman }) {
  const app = express();
  app.use(express.json());

  app.get("/kesehatan", (req, res) => res.json({ status: "ok" }));

  app.post("/peminjaman", async (req, res) => {
    const hasil = skemaPinjam.safeParse(req.body);
    if (!hasil.success) throw new ErrorHttp(400, "Data tidak valid");
    const { anggotaId, bukuId } = hasil.data;
    res.status(201).json(await layananPeminjaman.pinjam(anggotaId, bukuId));
  });

  app.use((req, res) => res.status(404).json({ error: "Alamat tidak dikenal" }));

  app.use((err, req, res, next) => {
    if (err instanceof ErrorHttp) return res.status(err.status).json({ error: err.message });
    if (err.type === "entity.parse.failed") return res.status(400).json({ error: "Body harus JSON" });
    console.error(err);
    res.status(500).json({ error: "Terjadi kesalahan di server" });
  });

  return app;
}
