import assert from "node:assert/strict";
import test from "node:test";

export function checkStock(summarizeStock) {
  test("daftar kosong menghasilkan semua hitungan nol", () => {
    assert.deepEqual(summarizeStock([]), { titles: 0, outOfStock: 0, units: 0, byCategory: {} });
  });

  test("kategori yang berulang dijumlahkan tanpa mengubah masukan", () => {
    const records = Object.freeze([
      Object.freeze({ title: "A", category: "fiksi", stock: 2 }),
      Object.freeze({ title: "B", category: "fiksi", stock: 4 }),
      Object.freeze({ title: "C", category: "sains", stock: 0 }),
    ]);
    assert.deepEqual(summarizeStock(records), { titles: 3, outOfStock: 1, units: 6, byCategory: { fiksi: 6, sains: 0 } });
  });

  test("kunci kategori diperlakukan sebagai data", () => {
    const records = [{ title: "A", category: "__proto__", stock: 2 }];
    assert.deepEqual(summarizeStock(records).byCategory, { ["__proto__"]: 2 });
  });
}
