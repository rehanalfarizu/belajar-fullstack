// Uji otomatis. Jangan diubah. Soal ada di 02-daftar-login.mjs.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";
import { jalankan } from "../../alat/uji-http.mjs";
import { siapkanDatabase, jalankanSql } from "../../alat/uji-db.mjs";
import { pool } from "./db.mjs";
import { app } from "./02-daftar-login.mjs";
before(siapkanDatabase);
const api = await jalankan(app);
after(async () => {
  await api.tutup();
  await pool.end();
});
const login = (email, password) => api.post("/auth/login", { body: { email, password } });
test("login berhasil", async () => {
  const r = await login("sari@perpus.test", "sari12345");
  assert.deepEqual([r.status, r.data], [200, { id: 2, nama: "Sari Wulandari", peran: "anggota" }]);
  const kuki = r.headers.get("set-cookie");
  assert.match(kuki, /^token=/);
  assert.match(kuki, /HttpOnly/i);
  assert.match(kuki, /SameSite=Lax/i);
  assert.match(kuki, /Max-Age=7200/i);
  const isi = jwt.verify(kuki.slice(6, kuki.indexOf(";")), process.env.JWT_SECRET);
  assert.deepEqual([isi.sub, isi.peran], ["2", "anggota"]);
  assert.equal(isi.exp - isi.iat, 7200);
});
test("login gagal, pesan sama", async () => {
  const a = await login("sari@perpus.test", "salah123");
  const b = await login("tidakada@perpus.test", "sari12345");
  assert.deepEqual([a.status, a.data], [401, { error: "Email atau password salah" }]);
  assert.deepEqual([b.status, b.data], [a.status, a.data]);
  assert.equal(a.headers.get("set-cookie"), null);
});
test("daftar lalu login", async () => {
  const r = await api.post("/auth/daftar", { body: { email: "Fajar@Perpus.Test", nama: "Fajar Nugroho", password: "fajar12345", peran: "petugas" } });
  assert.deepEqual([r.status, r.data], [201, { id: 4, email: "fajar@perpus.test", nama: "Fajar Nugroho", peran: "anggota" }]);
  const [baris] = await jalankanSql("SELECT hash_password FROM pengguna WHERE id = 4");
  assert.match(baris.hash_password, /^[0-9a-f]{32}:[0-9a-f]{128}$/);
  assert.equal((await login("fajar@perpus.test", "fajar12345")).status, 200);
});
test("daftar ganda dan tidak valid", async () => {
  const r = await api.post("/auth/daftar", { body: { email: "sari@perpus.test", nama: "Sari Lain", password: "12345678" } });
  assert.deepEqual([r.status, r.data], [409, { error: "Email sudah terdaftar" }]);
  assert.equal((await api.post("/auth/daftar", { body: { email: "x@y.z", nama: "Xyz", password: "pendek" } })).status, 400);
  assert.equal((await api.post("/auth/daftar", { body: { email: "bukan-email", nama: "Xyz", password: "12345678" } })).status, 400);
});
test("tidak ada hash di respons", async () => {
  const r = await login("dodi@perpus.test", "dodi12345");
  assert.deepEqual(Object.keys(r.data).toSorted(), ["id", "nama", "peran"]);
  assert.doesNotMatch(JSON.stringify(r.data), /[0-9a-f]{32}/, "respons tidak boleh berisi hash");
});
