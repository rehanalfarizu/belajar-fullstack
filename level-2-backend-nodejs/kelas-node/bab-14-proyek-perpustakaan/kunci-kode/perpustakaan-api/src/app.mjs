import express from "express";
import cookieParser from "cookie-parser";
import { ErrorHttp } from "./bersama/error.mjs";
import { buatRuteAuth } from "./auth/auth.routes.mjs";
import { buatRuteBuku } from "./buku/buku.routes.mjs";
import { buatRuteAnggota } from "./anggota/anggota.routes.mjs";
import { buatRutePeminjaman } from "./peminjaman/peminjaman.routes.mjs";
import { buatRuteLaporan } from "./laporan/laporan.routes.mjs";

// Izinkan frontend (Live Server, Vite) memanggil API ini dari alamat lain, sambil membawa cookie.
function izinkanFrontend(req, res, next) {
  const asal = (process.env.ASAL_FRONTEND ?? "http://127.0.0.1:5500,http://localhost:5173").split(",");
  if (asal.includes(req.get("origin"))) {
    res.set("Access-Control-Allow-Origin", req.get("origin"));
    res.set("Access-Control-Allow-Credentials", "true");
    res.set("Access-Control-Allow-Headers", "content-type");
    res.set("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE");
    res.set("Vary", "Origin");
  }
  if (req.method === "OPTIONS") return res.status(204).end();
  next();
}

export function buatApp() {
  const app = express();
  app.use(izinkanFrontend);
  app.use(express.json());
  app.use(cookieParser());

  app.get("/kesehatan", (req, res) => res.json({ status: "ok" }));
  app.use("/auth", buatRuteAuth());
  app.use("/buku", buatRuteBuku());
  app.use("/anggota", buatRuteAnggota());
  app.use("/peminjaman", buatRutePeminjaman());
  app.use("/laporan", buatRuteLaporan());

  app.use((req, res) => res.status(404).json({ error: "Alamat tidak dikenal" }));

  app.use((err, req, res, next) => {
    if (err instanceof ErrorHttp) return res.status(err.status).json({ error: err.message });
    if (err.type === "entity.parse.failed") return res.status(400).json({ error: "Body harus JSON" });
    console.error(err);
    res.status(500).json({ error: "Terjadi kesalahan di server" });
  });

  return app;
}
