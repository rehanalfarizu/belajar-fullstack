// Tes otomatis untuk soal 09. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'latihan-saya', 'logika', '09-frekuensi-kata.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('09 Frekuensi Kata', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node modul-logika-problem-solving/cek.mjs mulai 09`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.frekuensiKata;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi frekuensiKata');
  assert.deepEqual(f('Kopi, kopi, dan teh.'), { kopi: 2, dan: 1, teh: 1 });
  assert.deepEqual(f('A a A'), { a: 3 });
  assert.deepEqual(f(''), {});
  assert.deepEqual(f('...'), {});
  assert.deepEqual(f('versi 2 dan versi 3'), { versi: 2, '2': 1, dan: 1, '3': 1 });
  assert.throws(() => f(5), TypeError);
});
