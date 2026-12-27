import assert from "node:assert/strict";
import test from "node:test";

export function check({ hashPassword, verifyPassword }) {
  test("bentuk simpanan benar dan tidak memuat kata sandi", async () => {
    const stored = await hashPassword("kuda-biru-7");
    assert.match(stored, /^scrypt:[0-9a-f]{32}:[0-9a-f]{64}$/);
    assert.equal(stored.includes("kuda-biru-7"), false);
  });
  test("kata sandi sama menghasilkan simpanan berbeda", async () => {
    assert.notEqual(await hashPassword("sama"), await hashPassword("sama"));
  });
  test("hanya kata sandi yang benar yang cocok", async () => {
    const stored = await hashPassword("kuda-biru-7");
    assert.equal(await verifyPassword("kuda-biru-7", stored), true);
    assert.equal(await verifyPassword("kuda-biru-8", stored), false);
    assert.equal(await verifyPassword("", stored), false);
  });
  test("simpanan rusak menghasilkan false, bukan galat", async () => {
    for (const stored of ["", "kuda-biru-7", "scrypt:aa", "scrypt:aa:bb", "lain:aa:bb", null, undefined]) {
      assert.equal(await verifyPassword("kuda-biru-7", stored), false, `simpanan ${stored}`);
    }
  });
}
