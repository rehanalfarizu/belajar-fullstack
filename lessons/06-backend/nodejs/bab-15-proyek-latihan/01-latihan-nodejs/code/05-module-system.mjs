// ============================================================
// SOAL 05 — SISTEM MODUL
// ============================================================
// Soal: soal/05-module-system.md
//
// File ini adalah lembar kerja dan catatanmu. Modul-modulnya kamu
// buat sendiri sebagai file terpisah di folder 05-modules/ (di samping
// salinan starter ini, di folder progress/workspace/ milikmu):
//
//   05-modules/
//   ├── math.mjs      (add, subtract, divide)
//   ├── utils.mjs     (capitalize)
//   ├── index.mjs     (import math dan utils, lalu cetak hasilnya)
//   └── lama/         (versi CommonJS, untuk dibandingkan)
//
// Kelas Node memakai ES Modules (import/export). CommonJS (require) tetap
// perlu kamu kenali, karena masih banyak dipakai di kode dan tutorial lama.
//
// ============================================================
// TODO(human): ES Modules — math.mjs
// ============================================================
// Buat math.mjs dengan fungsi add, subtract, divide. Coba dua gaya:
// - named export: export function add(a, b) { ... }
// - default export: export default { add, subtract, divide }
// Selesai kalau: kamu bisa menjelaskan beda `import { add } from "./math.mjs"`
// dan `import math from "./math.mjs"`.
//
// ============================================================
// TODO(human): ES Modules — utils.mjs dan index.mjs
// ============================================================
// utils.mjs: fungsi capitalize("andi") -> "Andi".
// index.mjs: import kedua modul (satu pakai named import, satu default import).
// Harapan output:
//   math.add(5, 3)           -> 8
//   math.divide(10, 2)       -> 5
//   utils.capitalize("andi") -> "Andi"
// Selesai kalau: `node index.mjs` dari folder 05-modules/ mencetak tiga baris di atas.
//
// ============================================================
// TODO(human): CommonJS — versi lama untuk dibandingkan
// ============================================================
// Di folder 05-modules/lama/, buat math.cjs dan index.cjs memakai
// module.exports dan require. Ekstensi .cjs memaksa Node membacanya sebagai
// CommonJS, apa pun isi package.json.
// Selesai kalau: `node lama/index.cjs` mencetak hasil yang sama, dan kamu bisa
// menyebut dua perbedaan require dan import (kapan dijalankan, ekstensi file).
//
// ============================================================
// TODO(human): Circular dependency (di CommonJS)
// ============================================================
// Di folder lama/, buat a.cjs dan b.cjs yang saling require di baris paling
// atas, lalu jalankan. Amati: nilai apa yang sampai ke salah satu modul, dan kenapa?
// Tulis penjelasannya dengan kata-katamu sendiri di komentar di bawah,
// lalu cari cara memperbaikinya tanpa menghapus salah satu require.
// Petunjuk: kapan tepatnya require() dijalankan, dan kapan module.exports terisi?
// Bonus: ulangi dengan a.mjs dan b.mjs. Error apa yang muncul, dan kenapa beda?
//
// ============================================================
// CATATAN SAYA
// ============================================================
// (tulis penjelasan circular dependency di sini)

console.log("=== Sistem Modul ===");
console.log("Kerjakan TODO(human) di atas, lalu jalankan index.mjs dari 05-modules/.");
