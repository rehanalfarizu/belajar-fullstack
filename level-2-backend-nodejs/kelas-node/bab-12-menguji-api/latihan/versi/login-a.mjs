import express from "express";

// Simulasi: password disimpan apa adanya HANYA supaya contoh ini pendek. Aslinya hash (bab 10).
const PENGGUNA = [{ email: "sari@perpus.test", password: "sari12345", nama: "Sari Wulandari" }];
const BATAS_GAGAL = 5;

export function buatApp() {
  const app = express();
  app.use(express.json());
  const gagal = new Map();   // email -> jumlah gagal berturut-turut

  app.post("/login", (req, res) => {
    const email = String(req.body?.email ?? "");
    const password = String(req.body?.password ?? "");
    if ((gagal.get(email) ?? 0) >= BATAS_GAGAL) {
      return res.status(429).json({ error: "Terlalu banyak percobaan" });
    }
    const p = PENGGUNA.find((x) => x.email === email);
    if (!p) return res.status(404).json({ error: "Email tidak terdaftar" });
    if (p.password !== password) {
      gagal.set(email, (gagal.get(email) ?? 0) + 1);
      return res.status(401).json({ error: "Email atau password salah" });
    }
    gagal.delete(email);
    res.cookie("token", "token-" + Date.now(), { httpOnly: true, sameSite: "lax" });
    res.json({ nama: p.nama });
  });

  return app;
}
