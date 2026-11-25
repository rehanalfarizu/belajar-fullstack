// Tes otomatis untuk soal 03. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'latihan-saya', 'logika', '03-tahun-kabisat.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('03 Tahun Kabisat', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node modul-logika-problem-solving/cek.mjs mulai 03`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.tahunKabisat;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi tahunKabisat');
  assert.equal(f(2024), true);
  assert.equal(f(2023), false);
  assert.equal(f(1900), false);
  assert.equal(f(2000), true);
  assert.equal(f(2100), false);
  assert.equal(f(2400), true);
  assert.equal(f(4), true);
  assert.throws(() => f(0), TypeError);
  assert.throws(() => f(2024.5), TypeError);
});
