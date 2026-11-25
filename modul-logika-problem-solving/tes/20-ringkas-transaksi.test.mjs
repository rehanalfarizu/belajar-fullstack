// Tes otomatis untuk soal 20. Jangan diedit: ubah kodemu, bukan tesnya.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'latihan-saya', 'logika', '20-ringkas-transaksi.mjs');
// Isi file jawaban tanpa komentar, untuk mengecek aturan khusus.
const require_src = () =>
  readFileSync(FILE, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

test('20 Ringkas Transaksi', async () => {
  if (!existsSync(FILE)) assert.fail(`Belum ada jawaban di ${FILE}. Jalankan: node modul-logika-problem-solving/cek.mjs mulai 20`);
  const mod = await import(pathToFileURL(FILE).href);
  const f = mod.ringkasTransaksi;
  assert.equal(typeof f, 'function', 'File harus mengekspor fungsi ringkasTransaksi');
  const t = [
    { kategori: 'makan', jumlah: 25000 },
    { kategori: 'transport', jumlah: 10000 },
    { kategori: 'makan', jumlah: 15000 },
    { kategori: 'buku', jumlah: 10000 },
  ];
  assert.deepEqual(f(t), [
    { kategori: 'makan', total: 40000, jumlahTransaksi: 2 },
    { kategori: 'buku', total: 10000, jumlahTransaksi: 1 },
    { kategori: 'transport', total: 10000, jumlahTransaksi: 1 },
  ]);
  assert.deepEqual(f([]), []);
  assert.throws(() => f([{ kategori: 'a', jumlah: 10.5 }]), RangeError);
  assert.throws(() => f([{ kategori: 'a', jumlah: 5 }, { kategori: '', jumlah: 5 }]), /1/);
  assert.throws(() => f([{ kategori: 'a', jumlah: -5 }]), RangeError);
  assert.throws(() => f('x'), TypeError);
});
