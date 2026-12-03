import express from "express";
import { readFileSync } from "node:fs";

const buku = JSON.parse(readFileSync(new URL("./buku.json", import.meta.url), "utf8"));

export const app = express();

const PEMBANDING = {
  judul: (a, b) => a.judul.localeCompare(b.judul),
  tahun: (a, b) => a.tahun - b.tahun,
  "-tahun": (a, b) => b.tahun - a.tahun,
};

function bilanganBulat(teks, bawaan) {
  if (teks === undefined) return bawaan;
  const n = Number(teks);
  return Number.isInteger(n) && n >= 1 ? n : null;
}

app.get("/buku", (req, res) => {
  const { cari = "", urut = "judul" } = req.query;
  const halaman = bilanganBulat(req.query.halaman, 1);
  const per = bilanganBulat(req.query.per, 5);
  if (halaman === null || per === null || !(urut in PEMBANDING)) {
    return res.status(400).json({ error: "Query tidak valid" });
  }
  const batasPer = Math.min(per, 20);

  const kata = cari.toLowerCase();
  const cocok = buku
    .filter((b) => b.judul.toLowerCase().includes(kata) || b.penulis.toLowerCase().includes(kata))
    .toSorted(PEMBANDING[urut]);

  const awal = (halaman - 1) * batasPer;
  res.json({
    data: cocok.slice(awal, awal + batasPer),
    halaman,
    per: batasPer,
    total: cocok.length,
    totalHalaman: Math.ceil(cocok.length / batasPer),
  });
});
