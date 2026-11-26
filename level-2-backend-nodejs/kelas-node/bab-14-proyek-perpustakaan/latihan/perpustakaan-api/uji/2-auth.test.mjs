import { test } from "node:test";
import assert from "node:assert/strict";
import { siapkanApi } from "./bantu.mjs";

const api = await siapkanApi();
const login = (email, password) => api.post("/auth/login", { body: { email, password } });

test("login berhasil memasang cookie HttpOnly", async () => {
  const r = await login("Sari@Perpus.test", "sari12345");
  assert.deepEqual([r.status, r.data], [200, { id: 2, nama: "Sari Wulandari", peran: "anggota" }]);
  assert.match(r.headers.get("set-cookie"), /^token=.+HttpOnly/i);
});

test("login gagal: pesan sama", async () => {
  const a = await login("sari@perpus.test", "salah");
  const b = await login("siapa@perpus.test", "sari12345");
  assert.deepEqual([a.status, a.data], [401, { error: "Email atau password salah" }]);
  assert.deepEqual(b.data, a.data);
});

test("cookie dari login dipakai untuk /auth/saya", async () => {
  const kuki = (await login("petugas@perpus.test", "petugas123")).headers.get("set-cookie").split(";")[0];
  const r = await api.get("/auth/saya", { headers: { cookie: kuki } });
  assert.deepEqual(r.data, { id: 1, nama: "Dewi Anggraini", peran: "petugas", anggotaId: null });
});

test("header Authorization: Bearer", async () => {
  const token = (await login("dodi@perpus.test", "dodi12345")).headers.get("set-cookie").split(";")[0].slice(6);
  const r = await api.get("/auth/saya", { headers: { authorization: `Bearer ${token}` } });
  assert.equal(r.data.anggotaId, 2);
});

test("tanpa login dan logout", async () => {
  assert.deepEqual(await api.get("/auth/saya").then((r) => [r.status, r.data]), [401, { error: "Belum login" }]);
  const r = await api.post("/auth/logout");
  assert.equal(r.status, 204);
  assert.match(r.headers.get("set-cookie"), /^token=;/);
});
