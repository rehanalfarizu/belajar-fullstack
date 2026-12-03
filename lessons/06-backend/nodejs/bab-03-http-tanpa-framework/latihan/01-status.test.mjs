// Uji otomatis. Jangan diubah. Soal ada di 01-status.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { buatServer } from "./01-status.mjs";
import { jalankan } from "../../alat/uji-http.mjs";
const api = await jalankan(buatServer());
test("GET /status", async () => {
  const r = await api.get("/status");
  assert.equal(r.status, 200);
  assert.equal(r.data.status, "ok");
  assert.ok(!Number.isNaN(Date.parse(r.data.waktu)));
  assert.match(r.headers.get("content-type"), /application\/json/);
});
test("alamat lain 404", async () => {
  const r = await api.get("/lain");
  assert.deepEqual([r.status, r.data], [404, { error: "Alamat tidak dikenal" }]);
});
test("POST /status juga 404", async () => assert.equal((await api.post("/status")).status, 404));
test.after(() => api.tutup());
