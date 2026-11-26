// Uji otomatis. Jangan diubah. Soal ada di 01-sapa.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
const FILE = "./01-sapa.mjs";
import { execFileSync } from "node:child_process";
const jalan = (...arg) => {
  try {
    return { kode: 0, keluar: execFileSync("node", [new URL(FILE, import.meta.url).pathname, ...arg], { encoding: "utf8" }).trim() };
  } catch (e) {
    return { kode: e.status, keluar: (e.stdout + e.stderr).trim() };
  }
};
test("satu nama", () => assert.equal(jalan("Sari").keluar, "Halo, Sari!"));
test("dua kata", () => assert.equal(jalan("Sari", "Wulandari").keluar, "Halo, Sari Wulandari!"));
test("tanpa argumen", () => assert.equal(jalan().keluar, "Halo, Tamu!"));
