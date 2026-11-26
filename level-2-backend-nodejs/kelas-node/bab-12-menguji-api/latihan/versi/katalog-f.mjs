import express from "express";

export function buatApp() {
  const app = express();
  app.use(express.json());
  const KATEGORI = ["fiksi", "nonfiksi", "teknologi"];
  const buku = [
    { id: 1, judul: "Laskar Pelangi", kategori: "fiksi" },
    { id: 2, judul: "Sapiens", kategori: "nonfiksi" },
    { id: 3, judul: "Clean Code", kategori: "teknologi" },
  ];

  app.get("/buku", (req, res) => {
    const { kategori } = req.query;
    if (kategori === undefined) return res.json(buku);
    if (!KATEGORI.includes(kategori)) return res.status(400).json({ error: "Kategori tidak dikenal" });
    res.json(buku.filter((b) => b.kategori === kategori));
  });

  app.get("/buku/:id", (req, res) => {
    const satu = buku.find((b) => b.id === Number(req.params.id));
    if (!satu) return res.status(404).json({ error: "Buku tidak ditemukan" });
    res.json(satu);
  });

  app.post("/buku", (req, res) => {
    const judul = typeof req.body?.judul === "string" ? req.body.judul.trim() : "";
    const { kategori } = req.body ?? {};
    if (!judul || !KATEGORI.includes(kategori)) return res.status(400).json({ error: "Data tidak valid" });
    const baru = { id: buku.length + 1, judul, kategori };
    if (req.body.id) baru.id = req.body.id;
    buku.push(baru);
    res.status(201).json(baru);
  });

  return app;
}
