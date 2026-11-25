// Tes otomatis untuk soal 11. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'latihan-saya', 'logika', '11-hapus-duplikat.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('11 Hapus Duplikat', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node modul-logika-problem-solving/cek.mjs mulai 11`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.hapusDuplikat;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi hapusDuplikat');
  const asli = [3, 1, 3, 2, 1];
  assert.deepEqual(f(asli), [3, 1, 2]);
  assert.deepEqual(asli, [3, 1, 3, 2, 1], 'array asli tidak boleh berubah');
  assert.deepEqual(f(['a', 'A', 'a']), ['a', 'A']);
  assert.deepEqual(f([]), []);
  const besar = Array.from({ length: 200000 }, (_, i) => i % 1000);
  const mulai = Date.now();
  assert.equal(f(besar).length, 1000);
  assert.ok(Date.now() - mulai < 1000, 'terlalu lambat untuk 200.000 item: cek kompleksitasmu');
  assert.throws(() => f('abc'), TypeError);
});
