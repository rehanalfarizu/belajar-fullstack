// Uji otomatis. Jangan diubah. Soal ada di 02-catatan.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { jalankan } from "../../alat/uji-http.mjs";
import { app } from "./02-catatan.mjs";
const api = await jalankan(app);
test("alur lengkap", async () => {
  let r = await api.post("/catatan", { body: { judul: "Rapat", isi: "jam 9", id: 99 } });
  assert.deepEqual([r.status, r.data], [201, { id: 1, judul: "Rapat", isi: "jam 9" }]);
  await api.post("/catatan", { body: { judul: "Belanja" } });
  r = await api.get("/catatan/2");
  assert.deepEqual(r.data, { id: 2, judul: "Belanja", isi: "" });
  r = await api.put("/catatan/1", { body: { judul: "Rapat pagi" } });
  assert.deepEqual([r.status, r.data], [200, { id: 1, judul: "Rapat pagi", isi: "" }]);
  r = await api.del("/catatan/1");
  assert.equal(r.status, 204);
  assert.equal(r.data, null);
  r = await api.post("/catatan", { body: { judul: "Baru" } });
  assert.equal(r.data.id, 3, "id tidak dipakai ulang");
  assert.deepEqual((await api.get("/catatan")).data.map((c) => c.id), [2, 3]);
});
test("404", async () => {
  for (const r of [await api.get("/catatan/50"), await api.put("/catatan/50", { body: { judul: "x" } }), await api.del("/catatan/50")]) {
    assert.deepEqual([r.status, r.data], [404, { error: "Catatan tidak ditemukan" }]);
  }
});
test("400", async () => {
  for (const r of [await api.post("/catatan", { body: { judul: "  " } }), await api.put("/catatan/2", { body: {} })]) {
    assert.deepEqual([r.status, r.data], [400, { error: "judul wajib diisi" }]);
  }
});
test.after(() => api.tutup());
