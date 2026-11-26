// Uji otomatis. Jangan diubah. Soal ada di 03-body.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { buatServer } from "./03-body.mjs";
import { jalankan } from "../../alat/uji-http.mjs";
const api = await jalankan(buatServer());
test("tambah dan ambil", async () => {
  const r = await api.post("/catatan", { body: { teks: "Rapat jam 9" } });
  assert.deepEqual([r.status, r.data], [201, { id: 1, teks: "Rapat jam 9" }]);
  await api.post("/catatan", { body: { teks: "Beli kertas" } });
  assert.deepEqual((await api.get("/catatan")).data.map((c) => c.id), [1, 2]);
});
test("bukan JSON", async () => {
  const r = await api.post("/catatan", { body: "{rusak", headers: { "content-type": "application/json" } });
  assert.deepEqual([r.status, r.data], [400, { error: "Body harus JSON" }]);
});
test("teks kosong", async () => {
  for (const body of [{ teks: "  " }, { teks: 5 }, {}]) {
    const r = await api.post("/catatan", { body });
    assert.deepEqual([r.status, r.data], [400, { error: "teks wajib diisi" }]);
  }
});
test.after(() => api.tutup());
