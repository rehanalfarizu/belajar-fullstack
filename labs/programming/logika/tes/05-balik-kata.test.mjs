// Tes otomatis untuk soal 05. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';
import { answerDirectory } from '../lokasi.mjs';

const FILE = join(answerDirectory, '05-balik-kata.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('05 Balik Urutan Kata', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node labs/programming/logika/cek.mjs mulai 05`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.balikKata;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi balikKata');
  assert.equal(f('saya suka kopi'), 'kopi suka saya');
  assert.equal(f('  halo   dunia '), 'dunia halo');
  assert.equal(f('satu'), 'satu');
  assert.equal(f(''), '');
  assert.equal(f('    '), '');
  assert.throws(() => f(123), TypeError);
});
