// Tes otomatis untuk soal 10. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'latihan-saya', 'logika', '10-kelompokkan.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('10 Kelompokkan Data', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node modul-logika-problem-solving/cek.mjs mulai 10`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.kelompokkan;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi kelompokkan');
  const data = [{ nama: 'A', kota: 'Jogja' }, { nama: 'B', kota: 'Solo' }, { nama: 'C', kota: 'Jogja' }, { nama: 'D' }];
  assert.deepEqual(f(data, 'kota'), {
    Jogja: [data[0], data[2]],
    Solo: [data[1]],
    'tanpa-nilai': [data[3]],
  });
  assert.deepEqual(f([], 'kota'), {});
  assert.deepEqual(f([{ n: 0 }, { n: 0 }], 'n'), { 0: [{ n: 0 }, { n: 0 }] });
  assert.throws(() => f('x', 'kota'), TypeError);
  assert.throws(() => f([], 5), TypeError);
});
