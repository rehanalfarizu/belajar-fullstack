// Alat bantu modul logika. Bisa dijalankan dari folder mana pun di repo.
//
//   node modul-logika-problem-solving/cek.mjs mulai 01   salin kerangka soal 01 ke latihan-saya/logika/
//   node modul-logika-problem-solving/cek.mjs 01         jalankan tes soal 01
//   node modul-logika-problem-solving/cek.mjs semua      jalankan semua tes + ringkasan kemajuan
//   node modul-logika-problem-solving/cek.mjs ulang 01   simpan jawaban lama ke arsip, mulai lagi dari file kosong

import { existsSync, mkdirSync, copyFileSync, renameSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';

const MODUL = dirname(fileURLToPath(import.meta.url));
const REPO = join(MODUL, '..');
const JAWABAN = join(REPO, 'latihan-saya', 'logika');
const ARSIP = join(JAWABAN, 'arsip');

const daftarSoal = readdirSync(join(MODUL, 'kerangka'))
  .filter((f) => f.endsWith('.mjs'))
  .sort()
  .map((f) => f.replace('.mjs', ''));

function cariSoal(no) {
  const kode = String(no).padStart(2, '0');
  const nama = daftarSoal.find((s) => s.startsWith(`${kode}-`));
  if (!nama) {
    console.error(`Soal "${no}" tidak ada. Pilihan: 01 sampai ${daftarSoal.length}.`);
    process.exit(1);
  }
  return nama;
}

function jalankanTes(nama) {
  const hasil = spawnSync(process.execPath, ['--test', join(MODUL, 'tes', `${nama}.test.mjs`)], {
    encoding: 'utf8',
  });
  return { lulus: hasil.status === 0, keluaran: (hasil.stdout ?? '') + (hasil.stderr ?? '') };
}

function pesanGagal(keluaran) {
  const baris = keluaran.split('\n');
  const penting = baris.filter((b) => /^\s+(error|expected|actual|message):/.test(b));
  return penting.length ? penting.join('\n') : baris.slice(0, 30).join('\n');
}

function tanggal() {
  return new Date().toISOString().slice(0, 10);
}

const [perintah, nomor] = process.argv.slice(2);

if (!perintah) {
  console.log('Pakai: cek.mjs mulai NN | cek.mjs NN | cek.mjs semua | cek.mjs ulang NN');
  process.exit(0);
}

if (perintah === 'mulai' || perintah === 'ulang') {
  if (!nomor) {
    console.error(`Tulis nomor soalnya, misalnya: cek.mjs ${perintah} 01`);
    process.exit(1);
  }
  const nama = cariSoal(nomor);
  const tujuan = join(JAWABAN, `${nama}.mjs`);
  mkdirSync(JAWABAN, { recursive: true });

  if (perintah === 'ulang' && existsSync(tujuan)) {
    mkdirSync(ARSIP, { recursive: true });
    const simpan = join(ARSIP, `${nama}-${tanggal()}-${Date.now()}.mjs`);
    renameSync(tujuan, simpan);
    console.log(`Jawaban lama disimpan di ${relative(REPO, simpan)}`);
  } else if (existsSync(tujuan)) {
    console.log(`Sudah ada: ${relative(REPO, tujuan)}. Tidak ditimpa. Pakai "ulang" untuk mulai dari kosong.`);
    process.exit(0);
  }

  copyFileSync(join(MODUL, 'kerangka', `${nama}.mjs`), tujuan);
  console.log(`Siap: ${relative(REPO, tujuan)}`);
  console.log(`Baca soalnya: modul-logika-problem-solving/soal/${nama}.md`);
  console.log('Tulis langkah dalam bahasa Indonesia dulu, baru kode. Tanpa AI.');
  process.exit(0);
}

if (perintah === 'semua') {
  let lulus = 0;
  for (const nama of daftarSoal) {
    const ada = existsSync(join(JAWABAN, `${nama}.mjs`));
    if (!ada) {
      console.log(`  ·  ${nama}  (belum dimulai)`);
      continue;
    }
    const hasil = jalankanTes(nama);
    if (hasil.lulus) lulus++;
    console.log(`  ${hasil.lulus ? '✔' : '✘'}  ${nama}`);
  }
  console.log(`\nLulus: ${lulus} dari ${daftarSoal.length} soal.`);
  process.exit(0);
}

const nama = cariSoal(perintah);
const hasil = jalankanTes(nama);
if (hasil.lulus) {
  console.log(`✔ Soal ${nama} lulus semua tes.`);
  console.log('Berikutnya: jelaskan kodemu dengan suara 2 menit, lalu centang checklist di soalnya.');
} else {
  console.log(`✘ Soal ${nama} belum lulus.\n`);
  console.log(pesanGagal(hasil.keluaran));
  console.log('\nBaca pesannya sampai habis. Tulis dua dugaan penyebabnya, lalu uji satu per satu.');
  process.exitCode = 1;
}
