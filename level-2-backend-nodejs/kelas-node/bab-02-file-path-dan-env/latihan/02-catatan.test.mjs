// Uji otomatis. Jangan diubah. Soal ada di 02-catatan.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { muat, tambah } from "./02-catatan.mjs";
const folder = await mkdtemp(path.join(tmpdir(), "catatan-"));
const lokasi = path.join(folder, "catatan.json");
test("file belum ada", async () => assert.deepEqual(await muat(lokasi), []));
test("tambah dua", async () => {
  assert.equal(await tambah(lokasi, "satu"), 1);
  assert.equal(await tambah(lokasi, "dua"), 2);
  const isi = JSON.parse(await readFile(lokasi, "utf8"));
  assert.deepEqual(isi.map((c) => c.teks), ["satu", "dua"]);
  assert.ok(!Number.isNaN(Date.parse(isi[0].waktu)));
});
test("error lain dilempar", async () => {
  const folderSaja = path.join(folder, "bukan-file");
  await mkdir(folderSaja);
  await assert.rejects(muat(folderSaja));
});
