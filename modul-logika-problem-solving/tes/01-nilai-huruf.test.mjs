// Tes otomatis untuk soal 01. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'latihan-saya', 'logika', '01-nilai-huruf.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('01 Nilai Huruf', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node modul-logika-problem-solving/cek.mjs mulai 01`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.nilaiHuruf;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi nilaiHuruf');
  assert.equal(f(92), 'A');
  assert.equal(f(85), 'A');
  assert.equal(f(84.9), 'B');
  assert.equal(f(70), 'B');
  assert.equal(f(55), 'C');
  assert.equal(f(54), 'D');
  assert.equal(f(40), 'D');
  assert.equal(f(39.5), 'E');
  assert.equal(f(0), 'E');
  assert.equal(f(100), 'A');
  assert.throws(() => f(101), RangeError);
  assert.throws(() => f(-1), RangeError);
  assert.throws(() => f('90'), TypeError);
  assert.throws(() => f(NaN), TypeError);
  assert.throws(() => f(null), TypeError);
});
