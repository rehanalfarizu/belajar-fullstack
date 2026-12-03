// Tes otomatis untuk soal 04. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';
import { answerDirectory } from '../lokasi.mjs';

const FILE = join(answerDirectory, '04-pola-segitiga.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('04 Pola Segitiga', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node labs/programming/logika/cek.mjs mulai 04`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.polaSegitiga;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi polaSegitiga');
  assert.equal(f(1), '*');
  assert.equal(f(3), '*\n**\n***');
  assert.equal(f(0), '');
  assert.equal(f(5).split('\n').length, 5);
  assert.equal(f(5).split('\n')[4], '*****');
  assert.throws(() => f(-1), RangeError);
  assert.throws(() => f(2.5), RangeError);
});
