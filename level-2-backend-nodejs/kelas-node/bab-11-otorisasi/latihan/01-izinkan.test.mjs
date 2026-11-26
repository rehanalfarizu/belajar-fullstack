// Uji otomatis. Jangan diubah. Soal ada di 01-izinkan.mjs.
import { test, after } from "node:test";
import assert from "node:assert/strict";
import express from "express";
import { jalankan } from "../../alat/uji-http.mjs";
import { izinkan } from "./01-izinkan.mjs";

const app = express();
app.use((req, res, next) => {
  const peran = req.get("x-uji-peran");
  if (peran) req.pengguna = { id: 1, peran };
  next();
});
app.get("/petugas", izinkan("petugas"), (req, res) => res.json({ ok: true }));
app.get("/dua", izinkan("petugas", "anggota"), (req, res) => res.json({ ok: true }));
const api = await jalankan(app);
after(() => api.tutup());
const sebagai = (peran) => ({ headers: { "x-uji-peran": peran } });
test("boleh", async () => {
  assert.equal((await api.get("/petugas", sebagai("petugas"))).status, 200);
  assert.equal((await api.get("/dua", sebagai("anggota"))).status, 200);
});
test("403", async () => assert.deepEqual(await api.get("/petugas", sebagai("anggota")).then((r) => [r.status, r.data]), [403, { error: "Tidak punya akses" }]));
test("peran asing", async () => assert.equal((await api.get("/dua", sebagai("tamu"))).status, 403));
test("401", async () => assert.deepEqual(await api.get("/petugas").then((r) => [r.status, r.data]), [401, { error: "Belum login" }]));
