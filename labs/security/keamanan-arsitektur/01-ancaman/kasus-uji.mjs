import assert from "node:assert/strict";
import test from "node:test";

export function check({ riskLevel, mustValidate }) {
  test("skor 6 dan 9 menjadi tinggi", () => {
    assert.equal(riskLevel(2, 3), "tinggi");
    assert.equal(riskLevel(3, 3), "tinggi");
  });
  test("skor 3 dan 4 menjadi sedang", () => {
    assert.equal(riskLevel(1, 3), "sedang");
    assert.equal(riskLevel(2, 2), "sedang");
  });
  test("skor 1 dan 2 menjadi rendah", () => {
    assert.equal(riskLevel(1, 1), "rendah");
    assert.equal(riskLevel(1, 2), "rendah");
  });
  test("angka di luar 1 sampai 3 dan teks ditolak", () => {
    for (const pair of [[0, 3], [4, 1], [1, 4], [1.5, 2], ["3", 3]]) {
      assert.equal(riskLevel(...pair), "tidak sah", `masukan ${JSON.stringify(pair)}`);
    }
  });
  test("data dari luar harus diperiksa", () => {
    assert.equal(mustValidate("browser"), true);
    assert.equal(mustValidate("perangkat"), true);
    assert.equal(mustValidate("konstanta"), false);
  });
  test("asal yang belum dikenal dianggap tidak aman", () => {
    assert.equal(mustValidate("sumber-baru"), true);
    assert.equal(mustValidate(undefined), true);
  });
}
