// Tes otomatis untuk soal 13. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'latihan-saya', 'logika', '13-faktorial.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('13 Faktorial Rekursif', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node modul-logika-problem-solving/cek.mjs mulai 13`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.faktorial;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi faktorial');
  assert.equal(f(0), 1n);
  assert.equal(f(1), 1n);
  assert.equal(f(5), 120n);
  assert.equal(f(20), 2432902008176640000n);
  assert.equal(f(25), 15511210043330985984000000n);
  assert.throws(() => f(-1), RangeError);
  assert.throws(() => f(2.5), RangeError);
  assert.throws(() => f(1001), RangeError);
});
