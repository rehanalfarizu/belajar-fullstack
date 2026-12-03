import express from "express";
import cookieParser from "cookie-parser";
import { ErrorHttp } from "./bersama/error.mjs";

export function buatApp() {
  const app = express();
  app.use(express.json());
  app.use(cookieParser());

  app.get("/kesehatan", (req, res) => res.json({ status: "ok" }));

  // Tahap 1-5: pasang rute setiap fitur di sini, misalnya
  // app.use("/buku", buatRuteBuku());

  app.use((req, res) => res.status(404).json({ error: "Alamat tidak dikenal" }));

  app.use((err, req, res, next) => {
    if (err instanceof ErrorHttp) return res.status(err.status).json({ error: err.message });
    if (err.type === "entity.parse.failed") return res.status(400).json({ error: "Body harus JSON" });
    console.error(err);
    res.status(500).json({ error: "Terjadi kesalahan di server" });
  });

  return app;
}
