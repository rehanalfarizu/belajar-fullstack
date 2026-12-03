import { constants, copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const modules = resolve(root, "labs/fundamentals/siklus");
const workspace = process.env.ACADEMY_PRACTICE_DIR ?? resolve(root, "progress/workspace/praktik");
const stages = new Map([
  ["terbimbing", "05-latihan-terbimbing/latihan.mjs"],
  ["mandiri", "06-latihan-mandiri/mandiri.mjs"],
  ["debugging", "07-debugging/debugging.mjs"],
  ["tantangan", "08-challenge/tantangan.mjs"],
]);

export function practicePath(id) {
  return relative(root, resolve(modules, id, "README.md"));
}

export function verifyPractice(id) {
  const required = [
    "README.md", "01-teori.md", "02-contoh/contoh.mjs", "03-baca-kode/bacaan.mjs",
    "04-prediksi-output.md", ...stages.values(), "09-tests/kontrak.test.mjs",
    "10-troubleshooting.md", "11-refleksi.md", "12-referensi.md",
    ...[...stages.values()].map((source) => `${dirname(source)}/README.md`),
  ];
  for (const file of required) {
    const info = statSync(resolve(modules, id, file), { throwIfNoEntry: false });
    if (!info?.isFile() || info.size === 0) throw new Error(`Praktikum ${id} belum lengkap: ${file}.`);
  }
}

export function preparePractice(id) {
  verifyPractice(id);
  console.log(`Panduan: ${practicePath(id)}`);
  for (const [stage, source] of stages) {
    const target = resolve(workspace, id, `${stage}.mjs`);
    mkdirSync(dirname(target), { recursive: true });
    try {
      copyFileSync(resolve(modules, id, source), target, constants.COPYFILE_EXCL);
      console.log(`  Dibuat: ${relative(root, target)}`);
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
      console.log(`  Sudah ada: ${relative(root, target)}`);
    }
  }
  console.log(`Uji latihan mandiri: npm run belajar -- uji ${id} mandiri`);
}

export function testPractice(id, stage = "semua") {
  if (stage !== "semua" && !stages.has(stage)) {
    throw new Error("Pilih tahap terbimbing, mandiri, debugging, tantangan, atau semua.");
  }
  const selected = stage === "semua" ? [...stages.keys()] : [stage];
  const directory = resolve(workspace, id);
  for (const name of selected) {
    if (!statSync(resolve(directory, `${name}.mjs`), { throwIfNoEntry: false })?.isFile()) {
      throw new Error(`Siapkan berkas kerja dengan npm run belajar -- praktik ${id}.`);
    }
  }
  const env = { ...process.env, ACADEMY_TEST_WORKSPACE: directory, ACADEMY_TEST_STAGE: stage };
  delete env.NODE_TEST_CONTEXT;
  const result = spawnSync(process.execPath, ["--test", "--test-timeout=10000", resolve(modules, id, "09-tests/kontrak.test.mjs")], {
    stdio: "inherit",
    env,
  });
  if (result.error) throw result.error;
  return result.status ?? 1;
}
