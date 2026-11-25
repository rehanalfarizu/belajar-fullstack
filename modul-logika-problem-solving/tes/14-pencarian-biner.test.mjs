// Tes otomatis untuk soal 14. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'latihan-saya', 'logika', '14-pencarian-biner.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('14 Pencarian Biner', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node modul-logika-problem-solving/cek.mjs mulai 14`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.pencarianBiner;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi pencarianBiner');
  const a = [1, 3, 5, 7, 9, 11];
  a.forEach((x, i) => assert.equal(f(a, x), i));
  assert.equal(f(a, 4), -1);
  assert.equal(f(a, 0), -1);
  assert.equal(f(a, 12), -1);
  assert.equal(f([], 1), -1);
  assert.equal(f([5], 5), 0);
  const besar = Array.from({ length: 1000000 }, (_, i) => i * 2);
  assert.equal(f(besar, 1999998), 999999);
  assert.equal(f(besar, 3), -1);
  assert.throws(() => f('135', 3), TypeError);
});
