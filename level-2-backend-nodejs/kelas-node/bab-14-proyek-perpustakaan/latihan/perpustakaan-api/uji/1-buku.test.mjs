import { test } from "node:test";
import assert from "node:assert/strict";
import { siapkanApi, PETUGAS, SARI } from "./bantu.mjs";

const api = await siapkanApi();
const judul = (r) => r.data.data.map((b) => b.judul);

test("GET /kesehatan", async () => {
  assert.deepEqual((await api.get("/kesehatan")).data, { status: "ok" });
});

test("GET /buku bawaan: halaman 1, 10 per halaman, urut judul", async () => {
  const r = await api.get("/buku");
  assert.equal(r.status, 200);
  assert.deepEqual([r.data.halaman, r.data.per, r.data.total, r.data.data.length], [1, 10, 12, 10]);
  assert.equal(r.data.data[0].judul, "Anak Semua Bangsa");
  assert.deepEqual(Object.keys(r.data.data[0]).toSorted(), ["id", "judul", "kategori", "penulis", "stok", "tahun"]);
});

test("halaman 2", async () => {
  assert.deepEqual(judul(await api.get("/buku?halaman=2")), ["Sang Pemimpi", "Sapiens"]);
});

test("cari judul atau penulis tanpa beda huruf besar", async () => {
  assert.deepEqual(judul(await api.get("/buku?cari=PRAM")), ["Anak Semua Bangsa", "Bumi Manusia"]);
  assert.deepEqual(judul(await api.get("/buku?cari=code")), ["Clean Code"]);
});

test("kategori dan tersedia", async () => {
  const r = await api.get("/buku?kategori=teknologi&tersedia=true");
  assert.deepEqual([r.data.total, judul(r)], [2, ["Clean Code", "Eloquent JavaScript"]]);
  assert.deepEqual(judul(await api.get("/buku?tersedia=false")), ["Basis Data", "Negeri 5 Menara", "Sang Pemimpi"]);
});

test("query salah: 400", async () => {
  for (const q of ["per=0", "per=51", "halaman=x", "kategori=komik", "tersedia=mungkin"]) {
    assert.equal((await api.get("/buku?" + q)).status, 400, q);
  }
});

test("pencarian tidak bisa disuntik SQL", async () => {
  const r = await api.get("/buku?cari=" + encodeURIComponent("' OR 1=1 --"));
  assert.deepEqual([r.status, r.data.total], [200, 0]);
});

test("GET /buku/:id", async () => {
  assert.equal((await api.get("/buku/7")).data.judul, "Sapiens");
  const r = await api.get("/buku/99");
  assert.deepEqual([r.status, r.data], [404, { error: "Buku tidak ditemukan" }]);
  assert.equal((await api.get("/buku/abc")).status, 400);
});

test("POST /buku hanya petugas", async () => {
  const baru = { judul: "Refactoring", penulis: "Martin Fowler", kategori: "teknologi", tahun: 2018, stok: 2 };
  assert.equal((await api.post("/buku", { body: baru })).status, 401);
  assert.equal((await api.post("/buku", { ...SARI, body: baru })).status, 403);
  const r = await api.post("/buku", { ...PETUGAS, body: { ...baru, id: 99 } });
  assert.deepEqual([r.status, r.data], [201, { id: 13, ...baru }]);
  assert.equal((await api.post("/buku", { ...PETUGAS, body: { ...baru, stok: -1 } })).status, 400);
  assert.equal((await api.post("/buku", { ...PETUGAS, body: { judul: "Tanpa Penulis", kategori: "fiksi", stok: 1 } })).status, 400);
});

test("PATCH /buku/:id", async () => {
  const r = await api.patch("/buku/2", { ...PETUGAS, body: { stok: 4, id: 50 } });
  assert.deepEqual([r.status, r.data.id, r.data.judul, r.data.stok], [200, 2, "Sang Pemimpi", 4]);
  assert.equal((await api.patch("/buku/2", { ...PETUGAS, body: {} })).status, 400);
  assert.equal((await api.patch("/buku/2", { ...PETUGAS, body: { stok: -1 } })).status, 400);
  assert.equal((await api.patch("/buku/99", { ...PETUGAS, body: { stok: 1 } })).status, 404);
  assert.equal((await api.patch("/buku/2", { ...SARI, body: { stok: 9 } })).status, 403);
});

test("DELETE /buku/:id", async () => {
  assert.equal((await api.del("/buku/12", PETUGAS)).status, 204);
  assert.equal((await api.del("/buku/12", PETUGAS)).status, 404);
  const r = await api.del("/buku/1", PETUGAS);
  assert.deepEqual([r.status, r.data], [409, { error: "Buku masih punya riwayat peminjaman" }]);
});
