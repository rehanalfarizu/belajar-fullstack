import { test } from "node:test";
import assert from "node:assert/strict";
import { jalankan } from "../../alat/uji-http.mjs";
import { buatApp } from "./login.mjs";

const BENAR = { email: "sari@perpus.test", password: "sari12345" };

async function denganApi(fn) {
  const api = await jalankan(buatApp());
  try {
    await fn(api, (body) => api.post("/login", { body }));
  } finally {
    await api.tutup();
  }
}

test("login benar: hanya nama, cookie HttpOnly", () =>
  denganApi(async (api, login) => {
    const r = await login(BENAR);
    assert.equal(r.status, 200);
    assert.deepEqual(r.data, { nama: "Sari Wulandari" });
    assert.match(r.headers.get("set-cookie") ?? "", /^token=.*HttpOnly/i);
  }));

test("semua kegagalan sama persis", () =>
  denganApi(async (api, login) => {
    const a = await login({ ...BENAR, password: "salah" });
    const b = await login({ ...BENAR, password: "" });
    const c = await login({ email: "orang@lain.test", password: "sari12345" });
    assert.equal(a.status, 401);
    assert.deepEqual([b.status, b.data], [a.status, a.data]);
    assert.deepEqual([c.status, c.data], [a.status, a.data]);
  }));

test("5 gagal masih 401, ke-6 diblokir walau benar", () =>
  denganApi(async (api, login) => {
    for (let i = 1; i <= 5; i++) {
      assert.equal((await login({ ...BENAR, password: "salah" })).status, 401, `percobaan ${i}`);
    }
    assert.equal((await login(BENAR)).status, 429);
  }));

test("login berhasil mengatur ulang hitungan", () =>
  denganApi(async (api, login) => {
    for (let i = 0; i < 4; i++) await login({ ...BENAR, password: "salah" });
    assert.equal((await login(BENAR)).status, 200);
    for (let i = 0; i < 4; i++) await login({ ...BENAR, password: "salah" });
    assert.equal((await login(BENAR)).status, 200);
  }));
