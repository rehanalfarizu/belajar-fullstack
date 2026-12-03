// Menjalankan uji latihan. Dari folder lessons/06-backend/nodejs:
//   npm run uji -- bab-04-express-routing/latihan/          semua uji satu bab
//   npm run uji -- bab-04-express-routing/latihan/02-catatan.test.mjs   satu file
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const target = process.argv.slice(2);
if (target.length === 0) {
  console.error("Sebutkan folder atau file uji, misalnya: npm run uji -- bab-04-express-routing/latihan/");
  process.exit(1);
}

const file = [];
for (const t of target) {
  if (!existsSync(t)) {
    console.error(`Tidak ditemukan: ${t}`);
    process.exit(1);
  }
  if (statSync(t).isDirectory()) {
    for (const nama of readdirSync(t).sort()) {
      if (nama.endsWith(".test.mjs")) file.push(path.join(t, nama));
    }
  } else {
    file.push(t);
  }
}

const hasil = spawnSync(
  process.execPath,
  ["--env-file-if-exists=.env", "--test", "--test-concurrency=1", "--test-reporter=spec", ...file],
  { stdio: "inherit" },
);
process.exit(hasil.status ?? 1);
