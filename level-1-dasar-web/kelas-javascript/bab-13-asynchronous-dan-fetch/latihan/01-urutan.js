/*
  JavaScript Bab 13 · Level 1: Tebak urutan

  Fungsi jalankan di bawah mencatat ke array log. Tanpa menjalankan, isi array tebakan dengan
  urutan yang kamu kira, lalu jalankan. Tulis di jawaban.md kenapa urutannya begitu.

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-13-asynchronous-dan-fetch/latihan/01-urutan.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

const log = [];

async function jalankan() {
  log.push("A");
  setTimeout(() => log.push("B"), 0);
  await Promise.resolve();
  log.push("C");
  await new Promise((r) => setTimeout(r, 10));
  log.push("D");
}

log.push("E");
const selesai = jalankan();
log.push("F");

// isi tebakanmu, misalnya ["A", "B", ...]
const tebakan = [];

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
selesai.then(() => uji("urutan", tebakan, log));
