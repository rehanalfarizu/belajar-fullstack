import assert from "node:assert/strict";
import test from "node:test";

export function check({ loadConfig, redact, toPublicError }) {
  const secret = "s".repeat(32);
  test("PORT memakai 3000 kalau tidak diisi", () => {
    assert.deepEqual(loadConfig({ SESSION_SECRET: secret }), { port: 3000, sessionSecret: secret });
  });
  test("PORT menjadi angka dan batasnya diperiksa", () => {
    assert.equal(loadConfig({ PORT: "1", SESSION_SECRET: secret }).port, 1);
    assert.equal(loadConfig({ PORT: "65535", SESSION_SECRET: secret }).port, 65535);
    for (const PORT of ["0", "65536", "abc", "", "80.5", "-1"]) {
      assert.throws(() => loadConfig({ PORT, SESSION_SECRET: secret }), { message: "PORT tidak sah" }, `PORT ${PORT}`);
    }
  });
  test("rahasia kosong atau pendek ditolak tanpa menampilkan isinya", () => {
    for (const SESSION_SECRET of [undefined, "", "s".repeat(31)]) {
      assert.throws(() => loadConfig({ SESSION_SECRET }), { message: "SESSION_SECRET tidak sah" });
    }
  });
  test("properti rahasia disembunyikan sampai ke bagian dalam", () => {
    assert.deepEqual(
      redact({ user: "nina", Password: "x", headers: { Authorization: "y", accept: "json" }, list: [{ token: "z" }, 1] }),
      {
        user: "nina", Password: "[disembunyikan]",
        headers: { Authorization: "[disembunyikan]", accept: "json" },
        list: [{ token: "[disembunyikan]" }, 1],
      },
    );
  });
  test("data asli tidak berubah dan null aman", () => {
    const original = { password: "x", note: null };
    assert.deepEqual(redact(original), { password: "[disembunyikan]", note: null });
    assert.deepEqual(original, { password: "x", note: null });
  });
  test("galat yang disengaja boleh tampil", () => {
    const error = Object.assign(new Error("Ruangan tidak ditemukan."), { expose: true, status: 404 });
    assert.deepEqual(toPublicError(error, "r1"), {
      status: 404, body: { error: "Ruangan tidak ditemukan.", requestId: "r1" },
    });
  });
  test("galat lain tidak membocorkan detail", () => {
    const expected = { status: 500, body: { error: "Terjadi kesalahan di server.", requestId: "r2" } };
    assert.deepEqual(toPublicError(new Error("no such table: users"), "r2"), expected);
    assert.deepEqual(toPublicError(Object.assign(new Error("rinci"), { status: 400 }), "r2"), expected);
  });
}
