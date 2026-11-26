// Uji otomatis. Jangan diubah. Soal ada di 03-sesi.mjs.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";
import { jalankan } from "../../alat/uji-http.mjs";
import { siapkanDatabase, jalankanSql } from "../../alat/uji-db.mjs";
import { pool } from "./db.mjs";
import { app } from "./03-sesi.mjs";
before(siapkanDatabase);
const api = await jalankan(app);
after(async () => {
  await api.tutup();
  await pool.end();
});
const RAHASIA = process.env.JWT_SECRET;
const kuki = (id, peran, opsi = { expiresIn: "1h" }) => ({ headers: { cookie: `token=${jwt.sign({ sub: String(id), peran }, RAHASIA, opsi)}` } });
const PETUGAS = kuki(1, "petugas");
const SARI = kuki(2, "anggota");
const DODI = kuki(3, "anggota");
test("cookie", async () => {
  const r = await api.get("/auth/saya", SARI);
  assert.deepEqual([r.status, r.data], [200, { id: 2, nama: "Sari Wulandari", peran: "anggota", anggotaId: 1 }]);
});
test("bearer", async () => {
  const token = jwt.sign({ sub: "1", peran: "petugas" }, RAHASIA);
  const r = await api.get("/auth/saya", { headers: { authorization: `Bearer ${token}` } });
  assert.deepEqual(r.data, { id: 1, nama: "Dewi Anggraini", peran: "petugas", anggotaId: null });
});
test("tanpa token", async () => assert.deepEqual(await api.get("/auth/saya").then((r) => [r.status, r.data]), [401, { error: "Belum login" }]));
test("token palsu", async () => {
  const palsu = jwt.sign({ sub: "1", peran: "petugas" }, "tebakan-rahasia");
  assert.deepEqual((await api.get("/auth/saya", { headers: { cookie: `token=${palsu}` } })).data, { error: "Belum login" });
  assert.equal((await api.get("/auth/saya", { headers: { cookie: "token=sampah" } })).status, 401);
});
test("kedaluwarsa", async () => {
  const r = await api.get("/auth/saya", kuki(2, "anggota", { expiresIn: -5 }));
  assert.deepEqual([r.status, r.data], [401, { error: "Sesi berakhir, silakan login lagi" }]);
});
test("peran dari database, bukan dari token", async () => {
  const r = await api.get("/auth/saya", kuki(3, "petugas"));
  assert.equal(r.data.peran, "anggota");
});
test("pengguna dihapus", async () => {
  await jalankanSql("DELETE FROM pengguna WHERE id = 3");
  assert.deepEqual((await api.get("/auth/saya", DODI)).data, { error: "Belum login" });
});
test("logout", async () => {
  const r = await api.post("/auth/logout", SARI);
  assert.equal(r.status, 204);
  assert.match(r.headers.get("set-cookie"), /^token=;.*Expires=Thu, 01 Jan 1970/);
});
