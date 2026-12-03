import express from "express";

export const app = express();

// 1. Middleware pencatat: berjalan untuk SETIAP request
app.use((req, res, next) => {
  const mulai = Date.now();
  res.on("finish", () => {
    console.log(`${req.method} ${req.url} -> ${res.statusCode} (${Date.now() - mulai} ms)`);
  });
  next();                       // lanjut ke middleware/rute berikutnya
});

app.use(express.json());

const buku = [{ id: 1, judul: "Laskar Pelangi", stok: 3 }];

app.get("/buku", (req, res) => res.json(buku));

app.get("/rusak", () => {
  throw new Error("kode error di sini");
});

app.get("/rusak-async", async () => {
  await Promise.resolve();
  throw new Error("error di fungsi async");
});

// 2. Tidak ada rute yang cocok -> 404 JSON
app.use((req, res) => {
  res.status(404).json({ error: "Alamat tidak dikenal" });
});

// 3. Penangan error: EMPAT parameter
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Body harus JSON" });
  }
  console.error("ERROR:", err.message);
  res.status(500).json({ error: "Terjadi kesalahan di server" });
});
