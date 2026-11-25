// Tes otomatis untuk soal 06. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'latihan-saya', 'logika', '06-palindrom.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('06 Palindrom', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node modul-logika-problem-solving/cek.mjs mulai 06`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.palindrom;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi palindrom');
  assert.equal(f('Kasur ini rusak'), true);
  assert.equal(f('A man, a plan, a canal: Panama'), true);
  assert.equal(f('halo'), false);
  assert.equal(f('12321'), true);
  assert.equal(f('12 3 21!'), true);
  assert.equal(f('ab'), false);
  assert.equal(f(''), true);
  assert.equal(f('!!!'), true);
  assert.throws(() => f(null), TypeError);
});
