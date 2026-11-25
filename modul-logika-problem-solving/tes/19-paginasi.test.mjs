// Tes otomatis untuk soal 19. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'latihan-saya', 'logika', '19-paginasi.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('19 Paginasi', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node modul-logika-problem-solving/cek.mjs mulai 19`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.paginasi;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi paginasi');
  const it = ['a', 'b', 'c', 'd', 'e'];
  assert.deepEqual(f(it, 1, 2), { data: ['a', 'b'], halaman: 1, perHalaman: 2, total: 5, totalHalaman: 3 });
  assert.deepEqual(f(it, 3, 2), { data: ['e'], halaman: 3, perHalaman: 2, total: 5, totalHalaman: 3 });
  assert.deepEqual(f(it, 4, 2).data, []);
  assert.deepEqual(f([], 1, 10), { data: [], halaman: 1, perHalaman: 10, total: 0, totalHalaman: 0 });
  assert.deepEqual(f(it, 1, 10).data, it);
  assert.throws(() => f(it, 0, 2), RangeError);
  assert.throws(() => f(it, 1, 0), RangeError);
  assert.throws(() => f(it, 1.5, 2), RangeError);
  assert.throws(() => f(it, 1, 101), RangeError);
  assert.throws(() => f('abc', 1, 2), TypeError);
});
