// Tes otomatis untuk soal 16. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'latihan-saya', 'logika', '16-ratakan.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('16 Ratakan Array Bersarang', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node modul-logika-problem-solving/cek.mjs mulai 16`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.ratakan;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi ratakan');
  assert.deepEqual(f([1, [2, [3, [4]], 5]]), [1, 2, 3, 4, 5]);
  assert.deepEqual(f([1, [], [2]]), [1, 2]);
  assert.deepEqual(f([]), []);
  assert.deepEqual(f([['a'], [['b', ['c']]]]), ['a', 'b', 'c']);
  assert.deepEqual(f([[[[[[7]]]]]]), [7]);
  const sumber = require_src();
  assert.ok(!/\.(flat|flatMap)\s*\(/.test(sumber), 'jangan memakai .flat() atau .flatMap()');
  assert.throws(() => f(5), TypeError);
});
