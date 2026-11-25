// Tes otomatis untuk soal 12. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'latihan-saya', 'logika', '12-dua-angka-jumlah.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('12 Dua Angka dengan Jumlah Tertentu', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node modul-logika-problem-solving/cek.mjs mulai 12`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.duaAngkaJumlah;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi duaAngkaJumlah');
  assert.deepEqual(f([2, 7, 11, 15], 9), [0, 1]);
  assert.deepEqual(f([3, 2, 4], 6), [1, 2]);
  assert.deepEqual(f([3, 3], 6), [0, 1]);
  assert.deepEqual(f([1, 5, 1, 5], 6), [0, 1]);
  assert.equal(f([1, 2], 10), null);
  assert.equal(f([5], 10), null);
  assert.deepEqual(f([-1, 4, 0], -1), [0, 2]);
  const besar = Array.from({ length: 100000 }, (_, i) => i);
  const mulai = Date.now();
  assert.deepEqual(f(besar, 199997), [99998, 99999]);
  assert.ok(Date.now() - mulai < 1000, 'terlalu lambat: versi bersarang tidak cukup untuk data besar');
  assert.throws(() => f('1,2', 3), TypeError);
});
