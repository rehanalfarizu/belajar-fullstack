// Tes otomatis untuk soal 02. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'latihan-saya', 'logika', '02-jumlah-genap.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('02 Jumlah Bilangan Genap', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node modul-logika-problem-solving/cek.mjs mulai 02`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.jumlahGenap;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi jumlahGenap');
  assert.equal(f(10), 30);
  assert.equal(f(1), 0);
  assert.equal(f(2), 2);
  assert.equal(f(7), 12);
  assert.equal(f(0), 0);
  assert.equal(f(-5), 0);
  assert.equal(f(1000), 250500);
  assert.throws(() => f(3.5), TypeError);
  assert.throws(() => f('10'), TypeError);
});
