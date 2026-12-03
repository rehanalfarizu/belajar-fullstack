// Uji otomatis. Jangan diubah. Soal ada di 02-denda.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
const FILE = "./02-denda.mjs";
import { execFileSync } from "node:child_process";
const jalan = (...arg) => {
  try {
    return { kode: 0, keluar: execFileSync("node", [new URL(FILE, import.meta.url).pathname, ...arg], { encoding: "utf8" }).trim() };
  } catch (e) {
    return { kode: e.status, keluar: (e.stdout + e.stderr).trim() };
  }
};
test("mahasiswa bawaan", () => assert.deepEqual(jalan("5"), { kode: 0, keluar: "Denda: Rp5000" }));
test("dosen", () => assert.equal(jalan("5", "dosen").keluar, "Denda: Rp2500"));
test("maksimal", () => assert.equal(jalan("40").keluar, "Denda: Rp20000"));
test("nol hari", () => assert.equal(jalan("0").keluar, "Denda: Rp0"));
test("hari bukan angka", () => assert.equal(jalan("tiga").kode, 1));
test("hari negatif", () => assert.equal(jalan("-2").kode, 1));
test("jenis salah", () => assert.equal(jalan("2", "tamu").kode, 1));
test("tanpa argumen", () => assert.equal(jalan().kode, 1));
