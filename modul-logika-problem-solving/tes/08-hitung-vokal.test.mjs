// Tes otomatis untuk soal 08. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'latihan-saya', 'logika', '08-hitung-vokal.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('08 Hitung Vokal', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node modul-logika-problem-solving/cek.mjs mulai 08`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.hitungVokal;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi hitungVokal');
  assert.equal(f('Belajar Pemrograman'), 7);
  assert.equal(f('AIUEO aiueo'), 10);
  assert.equal(f('xyz'), 0);
  assert.equal(f(''), 0);
  assert.throws(() => f(undefined), TypeError);
});
