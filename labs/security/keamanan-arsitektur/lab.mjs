// Menyiapkan berkas kerja dan memeriksa latihan modul ini.
// Pemakaian dari folder utama repo:
//   node labs/security/keamanan-arsitektur/lab.mjs siapkan
//   node labs/security/keamanan-arsitektur/lab.mjs uji 01
import { spawnSync } from "node:child_process";
import { constants, copyFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL("./", import.meta.url));
const root = resolve(here, "../../..");
const workspace = resolve(root, "progress/workspace/praktik/keamanan-arsitektur");
const chapters = readdirSync(here).filter((name) => /^\d\d-/.test(name)).sort();

function prepare() {
  mkdirSync(workspace, { recursive: true });
  for (const chapter of chapters) {
    const target = resolve(workspace, `${chapter}.mjs`);
    try {
      copyFileSync(resolve(here, chapter, "latihan.mjs"), target, constants.COPYFILE_EXCL);
      console.log(`Dibuat: ${relative(root, target)}`);
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
      console.log(`Sudah ada, tidak diubah: ${relative(root, target)}`);
    }
  }
}

function test(number) {
  const chapter = chapters.find((name) => name.startsWith(`${number}-`));
  if (!chapter) throw new Error("Tulis nomor bab dua angka, dari 01 sampai 13.");
  const file = resolve(workspace, `${chapter}.mjs`);
  if (!existsSync(file)) throw new Error("Berkas kerja belum ada. Jalankan perintah siapkan dulu.");

  const env = { ...process.env, LAB_CHAPTER: chapter, LAB_FILE: file };
  delete env.NODE_TEST_CONTEXT;
  const result = spawnSync(
    process.execPath,
    ["--no-warnings", "--test", "--test-timeout=30000", resolve(here, "uji-latihan.mjs")],
    { stdio: "inherit", env },
  );
  process.exitCode = result.status ?? 1;
}

try {
  const [command, number] = process.argv.slice(2);
  if (command === "siapkan") prepare();
  else if (command === "uji") test(number);
  else throw new Error("Pilih siapkan atau uji NOMOR, misalnya uji 01.");
} catch (error) {
  console.error(`Galat: ${error.message}`);
  process.exitCode = 1;
}
