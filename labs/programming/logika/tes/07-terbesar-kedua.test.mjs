// Tes otomatis untuk soal 07. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';
import { answerDirectory } from '../lokasi.mjs';

const FILE = join(answerDirectory, '07-terbesar-kedua.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('07 Nilai Terbesar Kedua', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node labs/programming/logika/cek.mjs mulai 07`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.terbesarKedua;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi terbesarKedua');
  assert.equal(f([3, 9, 5, 9]), 5);
  assert.equal(f([1, 2]), 1);
  assert.equal(f([-2, -8, -1]), -2);
  assert.equal(f([4, 4]), null);
  assert.equal(f([7]), null);
  assert.equal(f([]), null);
  assert.equal(f([5, 1, 5, 3, 1]), 3);
  assert.throws(() => f('1,2'), TypeError);
});
