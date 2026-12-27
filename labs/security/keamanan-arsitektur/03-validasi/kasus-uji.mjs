import assert from "node:assert/strict";
import test from "node:test";

export function check({ parseJson, parseReading }) {
  test("JSON sah diterima sampai tepat di batas ukuran", () => {
    assert.deepEqual(parseJson('{"a":1}', 7), { ok: true, value: { a: 1 } });
  });
  test("isi yang terlalu besar ditolak sebelum diurai", () => {
    assert.deepEqual(parseJson('{"a":12}', 7), { ok: false, errors: ["BODY_TOO_LARGE"] });
    assert.deepEqual(parseJson("rusak sekali", 7), { ok: false, errors: ["BODY_TOO_LARGE"] });
  });
  test("ukuran dihitung dalam byte, bukan jumlah huruf", () => {
    assert.deepEqual(parseJson('"é"', 3), { ok: false, errors: ["BODY_TOO_LARGE"] });
  });
  test("JSON rusak tidak menghentikan program", () => {
    assert.deepEqual(parseJson("{rusak", 100), { ok: false, errors: ["JSON_INVALID"] });
  });
  test("bacaan sah hanya menyalin properti yang dikenal", () => {
    assert.deepEqual(parseReading({ room: "kamar-1", celsius: 25.5, role: "admin" }), {
      ok: true, value: { room: "kamar-1", celsius: 25.5 },
    });
  });
  test("null, array, dan teks bukan bacaan", () => {
    for (const body of [null, [], "kamar", 3, undefined]) {
      assert.deepEqual(parseReading(body), { ok: false, errors: ["BODY_INVALID"] });
    }
  });
  test("semua kesalahan dilaporkan berurutan", () => {
    assert.deepEqual(parseReading({ room: "<b>", celsius: "25" }), {
      ok: false, errors: ["ROOM_INVALID", "CELSIUS_INVALID"],
    });
    assert.deepEqual(parseReading({}), { ok: false, errors: ["ROOM_INVALID", "CELSIUS_INVALID"] });
  });
  test("batas nama 30 huruf dan batas suhu", () => {
    assert.equal(parseReading({ room: "a".repeat(30), celsius: -40 }).ok, true);
    assert.equal(parseReading({ room: "a", celsius: 85 }).ok, true);
    assert.deepEqual(parseReading({ room: "a".repeat(31), celsius: 85.1 }).errors, ["ROOM_INVALID", "CELSIUS_INVALID"]);
    assert.deepEqual(parseReading({ room: "kamar\n", celsius: Number.NaN }).errors, ["ROOM_INVALID", "CELSIUS_INVALID"]);
  });
}
