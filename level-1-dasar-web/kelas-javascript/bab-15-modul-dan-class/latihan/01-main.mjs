/*
  JavaScript Bab 15 · Level 1: Pecah menjadi modul

  File 01-logika.mjs di folder latihan masih kosong. Pindahkan fungsi hitungDenda dan
  formatRupiah dari file ini ke 01-logika.mjs, beri export, lalu import keduanya di sini. Uji
  di bawah harus tetap lulus.

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-15-modul-dan-class/latihan/01-main.mjs

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

import { hitungDenda, formatRupiah } from "./01-logika.mjs";

// Pindahkan dua fungsi ini ke 01-logika.mjs, lalu hapus dari sini:
// function hitungDenda(hari) { return Math.max(hari, 0) * 1000; }
// function formatRupiah(n) { return "Rp" + n.toLocaleString("id-ID"); }

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("hitungDenda(3)", hitungDenda(3), 3000);
uji("hitungDenda(-1)", hitungDenda(-1), 0);
uji("formatRupiah", formatRupiah(15000), "Rp15.000");
