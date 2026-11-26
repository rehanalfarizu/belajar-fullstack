// Uji otomatis. Jangan diubah. Soal ada di 02-katalog.uji.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

const fileUji = new URL("./02-katalog.uji.mjs", import.meta.url).pathname;
const { NODE_TEST_CONTEXT, ...envBersih } = process.env;   // supaya uji di dalam uji berjalan normal
const jalan = (versi) =>
  spawnSync(process.execPath, ["--test", "--test-reporter=dot", fileUji], {
    env: { ...envBersih, VERSI: versi },
    encoding: "utf8",
  });

test("ujimu lulus pada versi yang benar (versi/katalog-asli.mjs)", () => {
  const r = jalan("asli");
  assert.equal(r.status, 0, "Ujimu gagal pada kode yang benar. Periksa ujimu:\n" + r.stdout + r.stderr);
});

for (const versi of ["a", "b", "c", "d", "e", "f"]) {
  test(`ujimu menangkap kesalahan di versi/katalog-${versi}.mjs`, () => {
    assert.notEqual(jalan(versi).status, 0, "Ujimu masih lulus pada versi yang salah ini.");
  });
}
