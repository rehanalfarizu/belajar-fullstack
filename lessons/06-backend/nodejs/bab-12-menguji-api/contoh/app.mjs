import express from "express";

export function buatApp() {
  const app = express();
  const buku = [{ id: 1, judul: "Sapiens", stok: 3 }];
  app.get("/buku/:id", (req, res) => {
    const satu = buku.find((b) => b.id === Number(req.params.id));
    if (!satu) return res.status(404).json({ error: "Buku tidak ditemukan" });
    res.json(satu);
  });
  return app;
}
