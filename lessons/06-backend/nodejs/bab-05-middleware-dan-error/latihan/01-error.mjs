/*
  Node.js Bab 5 · Level 1: ErrorHttp dan penangan error

  Lengkapi class ErrorHttp, penangan 404, dan penangan error. Rute sudah ada. Aturan penangan
  error: ErrorHttp → status dan pesannya sendiri; body bukan JSON → 400 { "error": "Body harus
  JSON" }; error lain → 500 { "error": "Terjadi kesalahan di server" } tanpa membocorkan pesan
  aslinya. Alamat tidak dikenal → 404 { "error": "Alamat tidak dikenal" }.

  Uji dari folder lessons/06-backend/nodejs:
    npm run uji -- bab-05-middleware-dan-error/latihan/01-error.test.mjs

  Selesai kalau semua uji lulus (tanda ✔, tidak ada ✖).
*/

import express from "express";

export class ErrorHttp extends Error {
  // lengkapi
}

export const app = express();
app.use(express.json());

const buku = [{ id: 1, judul: "Laskar Pelangi", stok: 0 }];

app.get("/buku/:id", (req, res) => {
  const satu = buku.find((b) => b.id === Number(req.params.id));
  if (!satu) throw new ErrorHttp(404, "Buku tidak ditemukan");
  res.json(satu);
});

app.post("/buku/:id/pinjam", async (req, res) => {
  const satu = buku.find((b) => b.id === Number(req.params.id));
  if (!satu) throw new ErrorHttp(404, "Buku tidak ditemukan");
  if (satu.stok === 0) throw new ErrorHttp(409, "Stok habis");
  res.json({ ok: true });
});

app.get("/rahasia", () => {
  throw new Error("password database: abc123");
});

// penangan 404 di sini

// penangan error di sini
