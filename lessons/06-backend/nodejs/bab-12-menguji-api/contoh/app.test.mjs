import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { buatApp } from "./app.mjs";

describe("GET /buku/:id", () => {
  let server, alamat;

  before(async () => {
    server = buatApp().listen(0);                 // port 0 = pilih port kosong apa saja
    await new Promise((siap) => server.once("listening", siap));
    alamat = `http://127.0.0.1:${server.address().port}`;
  });

  after(() => server.close());

  it("200 untuk buku yang ada", async () => {
    const r = await fetch(`${alamat}/buku/1`);
    assert.equal(r.status, 200);
    assert.equal((await r.json()).judul, "Sapiens");
  });

  it("404 untuk buku yang tidak ada", async () => {
    const r = await fetch(`${alamat}/buku/9`);
    assert.equal(r.status, 404);
    assert.deepEqual(await r.json(), { error: "Buku tidak ditemukan" });
  });
});
