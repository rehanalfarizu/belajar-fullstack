// Tes otomatis untuk soal 17. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'latihan-saya', 'logika', '17-ringkas-log.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('17 Ringkas Log Server', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node modul-logika-problem-solving/cek.mjs mulai 17`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.ringkasLog;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi ringkasLog');
  const log = [
    '2026-11-21 10:00:01 [INFO] server mulai',
    '2026-11-21 10:00:02 [WARN] memori 80%',
    'baris aneh',
    '2026-11-21 10:00:05 [ERROR] database putus',
    '2026-11-21 10:00:06 [DEBUG] tidak dikenal',
    '2026-11-21 10:00:07 [info] huruf kecil',
    '2026-11-21 10:00:09 [ERROR] timeout API',
    '',
  ];
  assert.deepEqual(f(log), { jumlah: { INFO: 1, WARN: 1, ERROR: 2 }, rusak: 4, errorTerakhir: 'timeout API' });
  assert.deepEqual(f([]), { jumlah: { INFO: 0, WARN: 0, ERROR: 0 }, rusak: 0, errorTerakhir: null });
  assert.throws(() => f('log'), TypeError);
});
