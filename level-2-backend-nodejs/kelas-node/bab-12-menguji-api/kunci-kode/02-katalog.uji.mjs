import { test } from "node:test";
import assert from "node:assert/strict";
import { jalankan } from "../../alat/uji-http.mjs";
import { buatApp } from "./katalog.mjs";

async function denganApi(fn) {
  const api = await jalankan(buatApp());
  try {
    await fn(api);
  } finally {
    await api.tutup();
  }
}

test("GET /buku mengembalikan semua", () =>
  denganApi(async (api) => {
    const r = await api.get("/buku");
    assert.equal(r.status, 200);
    assert.deepEqual(r.data.map((b) => b.id), [1, 2, 3]);
  }));

test("menyaring kategori", () =>
  denganApi(async (api) => {
    assert.deepEqual((await api.get("/buku?kategori=fiksi")).data.map((b) => b.id), [1]);
  }));

test("kategori tidak dikenal 400", () =>
  denganApi(async (api) => {
    assert.equal((await api.get("/buku?kategori=komik")).status, 400);
  }));

test("detail 200 dan 404", () =>
  denganApi(async (api) => {
    assert.equal((await api.get("/buku/2")).data.judul, "Sapiens");
    const r = await api.get("/buku/99");
    assert.equal(r.status, 404);
    assert.ok(r.data.error);
  }));

test("POST membuat buku dengan id baru", () =>
  denganApi(async (api) => {
    const r = await api.post("/buku", { body: { judul: "Bumi Manusia", kategori: "fiksi", id: 50 } });
    assert.equal(r.status, 201);
    assert.deepEqual(r.data, { id: 4, judul: "Bumi Manusia", kategori: "fiksi" });
    assert.equal((await api.get("/buku/4")).data.judul, "Bumi Manusia");
  }));

test("POST menolak data salah", () =>
  denganApi(async (api) => {
    assert.equal((await api.post("/buku", { body: { judul: "  ", kategori: "fiksi" } })).status, 400);
    assert.equal((await api.post("/buku", { body: { kategori: "fiksi" } })).status, 400);
    assert.equal((await api.post("/buku", { body: { judul: "X", kategori: "komik" } })).status, 400);
  }));
