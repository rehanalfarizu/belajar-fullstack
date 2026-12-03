// Uji otomatis. Jangan diubah. Soal ada di 03-batasi.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { jalankan } from "../../alat/uji-http.mjs";
import { app, batasi } from "./03-batasi.mjs";
const api = await jalankan(app);
test("tiga lolos, keempat 429", async () => {
  const sisa = [];
  for (let i = 0; i < 3; i++) {
    const r = await api.post("/login");
    assert.equal(r.status, 200);
    sisa.push(r.headers.get("x-ratelimit-remaining"));
  }
  assert.deepEqual(sisa, ["2", "1", "0"]);
  const r = await api.post("/login");
  assert.deepEqual([r.status, r.data], [429, { error: "Terlalu banyak permintaan" }]);
  assert.equal(r.headers.get("retry-after"), "1");
});
test("setelah jendela berakhir", async () => {
  await new Promise((s) => setTimeout(s, 1100));
  assert.equal((await api.post("/login")).status, 200);
});
test("rute lain tidak dibatasi", async () => {
  for (let i = 0; i < 6; i++) assert.notEqual((await api.get("/lain")).status, 429);
});
test("jendela panjang", async () => {
  const kecil = (await import("express")).default();
  kecil.use(batasi({ maks: 1, jendelaMs: 60_000 }));
  kecil.get("/", (req, res) => res.json({}));
  const a = await jalankan(kecil);
  await a.get("/");
  const r = await a.get("/");
  assert.equal(r.status, 429);
  assert.ok(["59", "60"].includes(r.headers.get("retry-after")));
  await a.tutup();
});
test.after(() => api.tutup());
