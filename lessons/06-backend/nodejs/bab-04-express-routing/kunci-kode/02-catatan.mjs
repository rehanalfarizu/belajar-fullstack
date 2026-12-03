import express from "express";

export const app = express();
app.use(express.json());

const catatan = [];
let idBerikut = 1;

function cari(req, res) {
  const satu = catatan.find((c) => c.id === Number(req.params.id));
  if (!satu) res.status(404).json({ error: "Catatan tidak ditemukan" });
  return satu;
}

function ambilJudul(req, res) {
  const judul = typeof req.body?.judul === "string" ? req.body.judul.trim() : "";
  if (!judul) res.status(400).json({ error: "judul wajib diisi" });
  return judul;
}

app.get("/catatan", (req, res) => res.json(catatan));

app.get("/catatan/:id", (req, res) => {
  const satu = cari(req, res);
  if (satu) res.json(satu);
});

app.post("/catatan", (req, res) => {
  const judul = ambilJudul(req, res);
  if (!judul) return;
  const baru = { id: idBerikut++, judul, isi: req.body.isi ?? "" };
  catatan.push(baru);
  res.status(201).json(baru);
});

app.put("/catatan/:id", (req, res) => {
  const satu = cari(req, res);
  if (!satu) return;
  const judul = ambilJudul(req, res);
  if (!judul) return;
  satu.judul = judul;
  satu.isi = req.body.isi ?? "";
  res.json(satu);
});

app.delete("/catatan/:id", (req, res) => {
  const satu = cari(req, res);
  if (!satu) return;
  catatan.splice(catatan.indexOf(satu), 1);
  res.status(204).end();
});
