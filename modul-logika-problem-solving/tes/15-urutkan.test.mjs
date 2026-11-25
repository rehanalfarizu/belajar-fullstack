// Tes otomatis untuk soal 15. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'latihan-saya', 'logika', '15-urutkan.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('15 Urutkan Tanpa sort', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node modul-logika-problem-solving/cek.mjs mulai 15`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.urutkan;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi urutkan');
  const asli = [5, 2, 9, 1, 5, -3];
  assert.deepEqual(f(asli), [-3, 1, 2, 5, 5, 9]);
  assert.deepEqual(asli, [5, 2, 9, 1, 5, -3], 'array asli tidak boleh berubah');
  assert.deepEqual(f([]), []);
  assert.deepEqual(f([1]), [1]);
  assert.deepEqual(f([3, 2, 1]), [1, 2, 3]);
  assert.deepEqual(f([10, 9, 100]), [9, 10, 100]);
  const sumber = require_src();
  assert.ok(!/\.(sort|toSorted)\s*\(/.test(sumber), 'jangan memakai .sort() atau .toSorted()');
  assert.throws(() => f('321'), TypeError);
});
