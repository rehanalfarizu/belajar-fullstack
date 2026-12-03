import assert from "node:assert/strict";
import test from "node:test";

export function checkAverage(averageStock) {
  test("hanya stok yang tercatat dihitung", () => {
    assert.equal(averageStock([3, -1, 5]), 4);
  });
  test("stok nol dihitung sebagai data yang sah", () => {
    assert.equal(averageStock([0, 6]), 3);
  });
  test("data kosong atau belum diperiksa menghasilkan null", () => {
    assert.equal(averageStock([]), null);
    assert.equal(averageStock([-1, -1]), null);
  });
}
