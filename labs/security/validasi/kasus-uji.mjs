import assert from "node:assert/strict";
import test from "node:test";

export function checkPatron(validatePatron) {
  test("data yang sah disalin hanya dari properti yang dikenal", () => {
    assert.deepEqual(validatePatron({ name: " Nina ", email: "nina@example.test", age: 13, status: "lain" }), {
      ok: true, data: { name: "Nina", email: "nina@example.test", age: 13 },
    });
  });
  test("kode galat tidak memuat token masukan yang ditolak", () => {
    assert.deepEqual(validatePatron({ name: " ", email: "nilai-privat", age: "20" }), {
      ok: false, errors: ["NAME_INVALID", "EMAIL_INVALID", "AGE_INVALID"],
    });
  });
  test("null dan array ditolak sebelum propertinya dibaca", () => {
    assert.deepEqual(validatePatron(null), { ok: false, errors: ["BODY_INVALID"] });
    assert.deepEqual(validatePatron([]), { ok: false, errors: ["BODY_INVALID"] });
  });
  test("umur tepat pada batas tertinggi diterima", () => {
    assert.equal(validatePatron({ name: "Eka", email: "eka@example.test", age: 120 }).ok, true);
  });
}
