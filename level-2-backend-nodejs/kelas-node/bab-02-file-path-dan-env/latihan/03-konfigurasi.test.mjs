// Uji otomatis. Jangan diubah. Soal ada di 03-konfigurasi.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { bacaKonfigurasi } from "./03-konfigurasi.mjs";
const benar = { DATABASE_URL: "postgres://a:b@localhost/c", JWT_SECRET: "x".repeat(16) };
test("bawaan", () => assert.deepEqual(bacaKonfigurasi(benar), { port: 3000, databaseUrl: benar.DATABASE_URL, jwtSecret: benar.JWT_SECRET, mode: "development" }));
test("port dari env", () => assert.equal(bacaKonfigurasi({ ...benar, PORT: "8080" }).port, 8080));
test("semua salah sekaligus", () => {
  assert.throws(() => bacaKonfigurasi({ PORT: "99999", JWT_SECRET: "pendek" }), (e) =>
    ["PORT", "DATABASE_URL", "JWT_SECRET"].every((n) => e.message.includes(n)));
});
test("database bukan postgres", () => assert.throws(() => bacaKonfigurasi({ ...benar, DATABASE_URL: "mysql://x" }), /DATABASE_URL/));
