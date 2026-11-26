import express from "express";

export const app = express();
app.use(express.json());   // ubah body JSON menjadi req.body (dibahas di bab 5)

let buku = [
  { id: 1, judul: "Laskar Pelangi", stok: 3 },
  { id: 2, judul: "Sapiens", stok: 0 },
];
let idBerikut = 3;

app.get("/buku", (req, res) => {
  res.json(buku);
});

app.get("/buku/:id", (req, res) => {
  const satu = buku.find((b) => b.id === Number(req.params.id));
  if (!satu) return res.status(404).json({ error: "Buku tidak ditemukan" });
  res.json(satu);
});

app.post("/buku", (req, res) => {
  const { judul, stok = 0 } = req.body ?? {};
  if (!judul) return res.status(400).json({ error: "judul wajib diisi" });
  const baru = { id: idBerikut++, judul, stok };
  buku.push(baru);
  res.status(201).json(baru);
});

app.patch("/buku/:id", (req, res) => {
  const satu = buku.find((b) => b.id === Number(req.params.id));
  if (!satu) return res.status(404).json({ error: "Buku tidak ditemukan" });
  Object.assign(satu, req.body);
  res.json(satu);
});

app.delete("/buku/:id", (req, res) => {
  const sebelum = buku.length;
  buku = buku.filter((b) => b.id !== Number(req.params.id));
  if (buku.length === sebelum) return res.status(404).json({ error: "Buku tidak ditemukan" });
  res.status(204).end();
});
