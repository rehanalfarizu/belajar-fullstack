// Tes otomatis untuk soal 18. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'latihan-saya', 'logika', '18-validasi-pendaftaran.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('18 Validasi Formulir Pendaftaran', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node modul-logika-problem-solving/cek.mjs mulai 18`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.validasiPendaftaran;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi validasiPendaftaran');
  assert.deepEqual(f({ nama: 'Raihan', email: 'r@x.id', umur: 21, password: 'rahasia123' }), []);
  const salah = f({ nama: 'R', email: 'salah', umur: 15, password: 'pendek' });
  assert.equal(salah.length, 4);
  ['nama', 'email', 'umur', 'password'].forEach((k, i) => assert.ok(salah[i].startsWith(k), `pesan ke-${i} harus diawali "${k}"`));
  assert.equal(f({ nama: '   Ab   ', email: 'a@b.co', umur: 30, password: 'abc12345' })[0].startsWith('nama'), true);
  assert.equal(f({ nama: 'Budi', email: 'a@@b.co', umur: 30, password: 'abc12345' }).length, 1);
  assert.equal(f({ nama: 'Budi', email: 'a@bco', umur: 30, password: 'abc12345' }).length, 1);
  assert.equal(f({ nama: 'Budi', email: 'a@b.co', umur: 20.5, password: 'abc12345' }).length, 1);
  assert.equal(f({ nama: 'Budi', email: 'a@b.co', umur: '20', password: 'abc12345' }).length, 1);
  assert.equal(f({ nama: 'Budi', email: 'a@b.co', umur: 30, password: 'abcdefgh' }).length, 1);
  assert.equal(f({}).length, 4);
  assert.throws(() => f(null), TypeError);
  assert.throws(() => f('data'), TypeError);
});
