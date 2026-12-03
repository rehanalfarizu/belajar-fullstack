// Uji otomatis. Jangan diubah. Soal ada di 02-form-masuk.uji.jsx.
import { test, expect } from "vitest";
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

const relatif = new URL("./02-form-masuk.uji.jsx", import.meta.url).pathname;
const fileUji = existsSync(relatif) ? relatif : path.join(process.cwd(), relatif);
// Jalankan ujimu di proses vitest terpisah, sekali untuk setiap versi kode.
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith("VITEST") && k !== "NODE_ENV"));
const jalan = (versi) =>
  spawnSync("npx", ["vitest", "run", fileUji], { env: { ...env, VERSI: versi }, encoding: "utf8", cwd: process.cwd() });

test("ujimu lulus pada versi yang benar (versi/form-masuk-asli.jsx)", () => {
  const r = jalan("asli");
  expect(r.status, "Ujimu gagal pada kode yang benar:\n" + r.stdout.slice(-3000)).toBe(0);
}, 60000);

for (const versi of ["a", "b", "c", "d", "e", "f"]) {
  test(`ujimu menangkap kesalahan di versi/form-masuk-${versi}.jsx`, () => {
    expect(jalan(versi).status, "Ujimu masih lulus pada versi yang salah ini.").not.toBe(0);
  }, 60000);
}
