// Uji otomatis. Jangan diubah. Soal ada di 01-error.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { jalankan } from "../../alat/uji-http.mjs";
import { app, ErrorHttp } from "./01-error.mjs";
const api = await jalankan(app);
const cek = (r, s, e) => assert.deepEqual([r.status, r.data], [s, { error: e }]);
test("ErrorHttp", () => {
  const e = new ErrorHttp(418, "teko");
  assert.ok(e instanceof Error);
  assert.deepEqual([e.status, e.message], [418, "teko"]);
});
test("404 dari rute", async () => cek(await api.get("/buku/5"), 404, "Buku tidak ditemukan"));
test("409 dari async", async () => cek(await api.post("/buku/1/pinjam"), 409, "Stok habis"));
test("alamat tidak dikenal", async () => cek(await api.get("/apa"), 404, "Alamat tidak dikenal"));
test("body rusak", async () => cek(await api.post("/buku/1/pinjam", { body: "{x", headers: { "content-type": "application/json" } }), 400, "Body harus JSON"));
test("500 tidak bocor", async (t) => {
  t.mock.method(console, "error", () => {});
  const r = await api.get("/rahasia");
  cek(r, 500, "Terjadi kesalahan di server");
  assert.ok(!JSON.stringify(r.data).includes("abc123"));
});
test("rute normal", async () => assert.equal((await api.get("/buku/1")).data.judul, "Laskar Pelangi"));
test.after(() => api.tutup());
