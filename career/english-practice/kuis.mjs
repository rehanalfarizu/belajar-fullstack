// Kuis kartu Inggris dengan pengulangan berjarak (sistem Leitner).
// Jalankan dari folder ini:  node kuis.mjs
// Pilihan:  --max=15  (jumlah kartu per sesi)   --baru=5  (kartu baru per sesi)
//           --tag=tektokan  (hanya satu kelompok)   --semua  (ulangi semua kartu)
// Kemajuan disimpan di progress.json (otomatis dibuat).

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const dir = dirname(fileURLToPath(import.meta.url));
const kartuPath = join(dir, "kartu.json");
const progressPath = join(dir, "progress.json");

// Selisih hari sebelum kartu muncul lagi, menurut kotaknya (0 sampai 5).
const JEDA_HARI = [0, 1, 3, 7, 14, 30];

function bacaArgumen(argv) {
  const hasil = { max: 15, baru: 5, tag: null, semua: false };
  for (const a of argv) {
    if (a === "--semua") hasil.semua = true;
    else if (a.startsWith("--max=")) hasil.max = Number(a.slice(6));
    else if (a.startsWith("--baru=")) hasil.baru = Number(a.slice(7));
    else if (a.startsWith("--tag=")) hasil.tag = a.slice(6);
  }
  if (!Number.isInteger(hasil.max) || hasil.max < 1) hasil.max = 15;
  if (!Number.isInteger(hasil.baru) || hasil.baru < 0) hasil.baru = 5;
  return hasil;
}

function hariIni() {
  const d = new Date();
  const dua = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${dua(d.getMonth() + 1)}-${dua(d.getDate())}`;
}

function tambahHari(tanggal, n) {
  const [y, m, d] = tanggal.split("-").map(Number);
  const hasil = new Date(y, m - 1, d + n);
  const dua = (x) => String(x).padStart(2, "0");
  return `${hasil.getFullYear()}-${dua(hasil.getMonth() + 1)}-${dua(hasil.getDate())}`;
}

function bacaJson(path, cadangan) {
  if (!existsSync(path)) return cadangan;
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (err) {
    console.error(`File ${path} rusak: ${err.message}`);
    process.exit(1);
  }
}

function acak(daftar) {
  const salinan = [...daftar];
  for (let i = salinan.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [salinan[i], salinan[j]] = [salinan[j], salinan[i]];
  }
  return salinan;
}

function pilihKartu(kartu, progress, opsi, hari) {
  let kandidat = opsi.tag ? kartu.filter((k) => k.tag === opsi.tag) : kartu;
  if (kandidat.length === 0) {
    console.error(`Tidak ada kartu dengan tag "${opsi.tag}".`);
    process.exit(1);
  }
  if (opsi.semua) return acak(kandidat).slice(0, opsi.max);

  const jatuhTempo = kandidat.filter((k) => {
    const p = progress[k.id];
    return p && p.jatuhTempo <= hari;
  });
  const baru = kandidat.filter((k) => !progress[k.id]).slice(0, opsi.baru);
  return acak([...jatuhTempo, ...baru]).slice(0, opsi.max);
}

async function main() {
  const opsi = bacaArgumen(process.argv.slice(2));
  const kartu = bacaJson(kartuPath, []);
  const progress = bacaJson(progressPath, {});
  const hari = hariIni();
  const sesi = pilihKartu(kartu, progress, opsi, hari);

  if (sesi.length === 0) {
    console.log("Tidak ada kartu yang jatuh tempo hari ini. Pakai --semua untuk mengulang semuanya.");
    return;
  }

  const rl = createInterface({ input: stdin, output: stdout, terminal: false });
  const antrean = [];
  let menunggu = null;
  let habis = false;
  rl.on("line", (baris) => {
    if (menunggu) {
      const kirim = menunggu;
      menunggu = null;
      kirim(baris);
    } else antrean.push(baris);
  });
  rl.on("close", () => {
    habis = true;
    if (menunggu) {
      const kirim = menunggu;
      menunggu = null;
      kirim(null);
    }
  });
  // Mengembalikan satu baris input, atau null kalau input sudah habis.
  const tanya = (teks) => {
    stdout.write(teks);
    if (antrean.length > 0) return Promise.resolve(antrean.shift());
    if (habis) return Promise.resolve(null);
    return new Promise((resolve) => {
      menunggu = resolve;
    });
  };

  let lancar = 0;
  let selesai = 0;
  let berhenti = false;

  console.log(`\nSesi: ${sesi.length} kartu. Ucapkan jawabanmu dengan lantang SEBELUM menekan Enter.\n`);

  for (const k of sesi) {
    console.log(`[${k.tag}]  ${k.indo}`);
    if ((await tanya("   (ucapkan dulu, lalu tekan Enter) ")) === null) break;
    console.log(`   >> ${k.inggris}`);
    let jawab = "";
    while (!["y", "n", "q"].includes(jawab)) {
      const baris = await tanya("   Lancar tanpa ragu? y = ya, n = belum, q = berhenti: ");
      if (baris === null) {
        berhenti = true;
        break;
      }
      jawab = baris.trim().toLowerCase();
    }
    if (berhenti || jawab === "q") break;

    const sebelumnya = progress[k.id]?.kotak ?? 0;
    const kotak = jawab === "y" ? Math.min(sebelumnya + 1, JEDA_HARI.length - 1) : 0;
    progress[k.id] = { kotak, jatuhTempo: tambahHari(hari, JEDA_HARI[kotak]) };
    if (jawab === "y") lancar++;
    selesai++;
    console.log("");
  }

  rl.close();
  writeFileSync(progressPath, JSON.stringify(progress, null, 2) + "\n");

  const dikuasai = Object.values(progress).filter((p) => p.kotak >= 4).length;
  console.log(`Selesai: ${selesai} kartu, ${lancar} lancar.`);
  console.log(`Kartu yang sudah kuat (kotak 4 ke atas): ${dikuasai} dari ${kartu.length}.`);
}

main();
