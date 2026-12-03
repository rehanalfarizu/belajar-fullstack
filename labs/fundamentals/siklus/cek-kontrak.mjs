import assert from "node:assert/strict";
import { resolve } from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";

export function exerciseContract(cases) {
  const directory = process.env.ACADEMY_TEST_WORKSPACE;
  const selected = process.env.ACADEMY_TEST_STAGE;
  if (!directory) throw new Error("Jalankan pengujian melalui npm run belajar -- uji ID.");

  for (const [stage, checks] of Object.entries(cases)) {
    if (selected !== "semua" && selected !== stage) continue;
    for (const [name, args, expected] of checks) {
      test(`${stage} · ${name}`, async () => {
        const file = pathToFileURL(resolve(directory, `${stage}.mjs`));
        const { solve } = await import(file);
        const inputs = structuredClone(args);
        assert.equal(typeof solve, "function", "Pertahankan ekspor fungsi solve.");
        assert.deepEqual(await solve(...inputs), expected);
        assert.deepEqual(inputs, args, "Pertahankan data masukan.");
      });
    }
  }
}
