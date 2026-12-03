import { test } from "node:test";
import assert from "node:assert/strict";
import { hitungDenda } from "./denda.mjs";

test("mahasiswa Rp1.000 per hari, sebagai bawaan", () => {
  assert.equal(hitungDenda(3), 3000);
  assert.equal(hitungDenda(3, "mahasiswa"), 3000);
});

test("dosen Rp500 per hari", () => {
  assert.equal(hitungDenda(3, "dosen"), 1500);
});

test("satu hari sudah didenda", () => {
  assert.equal(hitungDenda(1), 1000);
});

test("nol dan negatif tidak didenda", () => {
  assert.equal(hitungDenda(0), 0);
  assert.equal(hitungDenda(-4), 0);
  assert.equal(hitungDenda(-4, "dosen"), 0);
});

test("maksimal Rp20.000 untuk semua jenis", () => {
  assert.equal(hitungDenda(20), 20000);
  assert.equal(hitungDenda(21), 20000);
  assert.equal(hitungDenda(100, "dosen"), 20000);
  assert.equal(hitungDenda(39, "dosen"), 19500);
});

test("hari bukan bilangan bulat ditolak", () => {
  assert.throws(() => hitungDenda(1.5));
  assert.throws(() => hitungDenda("3"));
});

test("jenis tidak dikenal ditolak", () => {
  assert.throws(() => hitungDenda(3, "tamu"));
});
