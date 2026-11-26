// Uji otomatis. Jangan diubah. Soal ada di 02-anggota.mjs.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { jalankan } from "../../alat/uji-http.mjs";
import { siapkanDatabase, jalankanSql } from "../../alat/uji-db.mjs";
import { pool } from "./db.mjs";
import { app } from "./02-anggota.mjs";
before(siapkanDatabase);
const api = await jalankan(app);
after(async () => {
  await api.tutup();
  await pool.end();
});
const baru = { nama: "Fajar Nugroho", nim: "24.11.0007", prodi: "Informatika" };
test("tambah", async () => {
  const r = await api.post("/anggota", { body: baru });
  assert.deepEqual([r.status, r.data], [201, { id: 7, ...baru }]);
});
test("tidak valid", async () => assert.equal((await api.post("/anggota", { body: { ...baru, nim: "1" } })).status, 400));
test("NIM ganda", async () => {
  const r = await api.post("/anggota", { body: { ...baru, nim: "22.11.0001" } });
  assert.deepEqual([r.status, r.data], [409, { error: "NIM sudah terdaftar" }]);
});
test("hapus yang punya riwayat", async () => {
  const r = await api.del("/anggota/1");
  assert.deepEqual([r.status, r.data], [409, { error: "Anggota masih punya riwayat peminjaman" }]);
});
test("hapus", async () => {
  assert.equal((await api.del("/anggota/6")).status, 204);
  assert.equal((await api.del("/anggota/6")).status, 404);
  assert.deepEqual(await jalankanSql("SELECT count(*)::int AS n FROM anggota"), [{ n: 6 }]);
});
test("error lain tidak bocor", async (t) => {
  t.mock.method(console, "error", () => {});
  const r = await api.del("/anggota/99999999999");
  assert.equal(r.status, 500);
  assert.ok(!JSON.stringify(r.data).includes("integer"));
});
