// Uji otomatis. Jangan diubah. Soal ada di 01-reducer.js.
import { test, expect } from "vitest";
import { AWAL, keranjangReducer as r } from "./01-reducer.js";
const b = (id, stok = 2) => ({ id, judul: `Buku ${id}`, stok });
test("tambah dan tolak", () => {
  let s = r(AWAL, { type: "tambah", buku: b(1) });
  expect(s).toEqual({ buku: [b(1)], pesan: "" });
  s = r(s, { type: "tambah", buku: b(1) });
  expect(s).toEqual({ buku: [b(1)], pesan: "Buku 1 sudah ada di daftar" });
  s = r(s, { type: "tambah", buku: b(2, 0) });
  expect(s.pesan).toBe("Buku 2 sedang habis");
  s = r(r(s, { type: "tambah", buku: b(3) }), { type: "tambah", buku: b(4) });
  expect(s.pesan).toBe("");
  s = r(s, { type: "tambah", buku: b(5) });
  expect(s.buku.map((x) => x.id)).toEqual([1, 3, 4]);
  expect(s.pesan).toBe("Daftar penuh (maksimal 3 buku)");
});
test("hapus dan kosongkan", () => {
  const s = { buku: [b(1), b(2)], pesan: "x" };
  expect(r(s, { type: "hapus", id: 1 })).toEqual({ buku: [b(2)], pesan: "" });
  expect(r(s, { type: "kosongkan" })).toEqual(AWAL);
});
test("tidak mengubah state lama", () => {
  const s = Object.freeze({ buku: Object.freeze([b(1)]), pesan: "" });
  expect(() => r(s, { type: "tambah", buku: b(2) })).not.toThrow();
  expect(() => r(s, { type: "hapus", id: 1 })).not.toThrow();
});
test("aksi tidak dikenal", () => {
  expect(() => r(AWAL, { type: "terbang" })).toThrow();
});
