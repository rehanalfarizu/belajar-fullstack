// Uji otomatis. Jangan diubah. Soal ada di 03-app.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { jalankan } from "../../alat/uji-http.mjs";
import { ErrorHttp } from "./error.mjs";
import { buatApp } from "./03-app.mjs";

async function denganLayanan(pinjam, fn) {
  const panggilan = [];
  const api = await jalankan(buatApp({ layananPeminjaman: { pinjam: async (...a) => (panggilan.push(a), pinjam(...a)) } }));
  try {
    await fn(api, panggilan);
  } finally {
    await api.tutup();
  }
}

test("kesehatan", () => denganLayanan(null, async (api) => assert.deepEqual((await api.get("/kesehatan")).data, { status: "ok" })));

test("201 dengan hasil layanan", () =>
  denganLayanan(async (a, b) => ({ id: 5, anggotaId: a, bukuId: b }), async (api, panggilan) => {
    const r = await api.post("/peminjaman", { body: { anggotaId: 1, bukuId: 7, lain: true } });
    assert.deepEqual([r.status, r.data], [201, { id: 5, anggotaId: 1, bukuId: 7 }]);
    assert.deepEqual(panggilan, [[1, 7]]);
  }));

test("ErrorHttp diteruskan", () =>
  denganLayanan(async () => { throw new ErrorHttp(409, "Stok habis"); }, async (api) => {
    const r = await api.post("/peminjaman", { body: { anggotaId: 1, bukuId: 7 } });
    assert.deepEqual([r.status, r.data], [409, { error: "Stok habis" }]);
  }));

test("error lain jadi 500 tanpa bocor", () =>
  denganLayanan(async () => { throw new Error("koneksi database putus: host 10.0.0.5"); }, async (api) => {
    const asli = console.error;
    console.error = () => {};
    try {
      const r = await api.post("/peminjaman", { body: { anggotaId: 1, bukuId: 7 } });
      assert.deepEqual([r.status, r.data], [500, { error: "Terjadi kesalahan di server" }]);
    } finally {
      console.error = asli;
    }
  }));

test("validasi sebelum memanggil layanan", () =>
  denganLayanan(async () => ({}), async (api, panggilan) => {
    for (const body of [{ anggotaId: "1", bukuId: 7 }, { anggotaId: 0, bukuId: 7 }, { anggotaId: 1 }]) {
      const r = await api.post("/peminjaman", { body });
      assert.deepEqual([r.status, r.data], [400, { error: "Data tidak valid" }], JSON.stringify(body));
    }
    assert.equal((await api.post("/peminjaman", { body: "{x", headers: { "content-type": "application/json" } })).status, 400);
    assert.deepEqual(panggilan, []);
  }));

test("404 JSON", () => denganLayanan(null, async (api) => assert.deepEqual(await api.get("/apa").then((r) => [r.status, r.data]), [404, { error: "Alamat tidak dikenal" }])));
