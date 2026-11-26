import express from "express";
import { ZodError } from "zod";
import { ErrorHttp } from "./bersama/error.mjs";
import { buatRuteBuku } from "./buku/buku.routes.mjs";

// App menerima layanan dari luar (dependency injection), jadi bisa diuji dengan layanan palsu.
export function buatApp({ layananBuku }) {
  const app = express();
  app.use(express.json());
  app.use("/buku", buatRuteBuku(layananBuku));

  app.use((req, res) => res.status(404).json({ error: "Alamat tidak dikenal" }));
  app.use((err, req, res, next) => {
    if (err instanceof ErrorHttp) return res.status(err.status).json({ error: err.message });
    if (err instanceof ZodError) return res.status(400).json({ error: "Data tidak valid" });
    console.error(err);
    res.status(500).json({ error: "Terjadi kesalahan di server" });
  });
  return app;
}
