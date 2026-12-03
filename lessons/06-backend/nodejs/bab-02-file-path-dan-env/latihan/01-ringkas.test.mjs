// Uji otomatis. Jangan diubah. Soal ada di 01-ringkas.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { ringkasKatalog } from "./01-ringkas.mjs";
const lokasi = new URL("./data-buku.json", import.meta.url).pathname;
test("ringkasan", async () => {
  assert.deepEqual(await ringkasKatalog(lokasi), { judul: 4, stok: 6, habis: ["Sapiens", "Basis Data"] });
});
