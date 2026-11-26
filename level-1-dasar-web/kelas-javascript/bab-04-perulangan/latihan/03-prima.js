/*
  JavaScript Bab 4 · Level 3: Pola dan bilangan prima

  1. Lengkapi apakahPrima(n): true kalau n bilangan prima (hanya habis dibagi 1 dan dirinya
  sendiri, n ≥ 2). Cukup periksa pembagi dari 2 sampai akar n (Math.sqrt). Tulis di jawaban.md
  kenapa cukup sampai akar n.
  2. Lengkapi primaSampai(n) yang mengembalikan array semua bilangan prima dari 2 sampai n,
  memakai apakahPrima.

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-04-perulangan/latihan/03-prima.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

function apakahPrima(n) {
}

function primaSampai(n) {
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("apakahPrima(1)", apakahPrima(1), false);
uji("apakahPrima(2)", apakahPrima(2), true);
uji("apakahPrima(9)", apakahPrima(9), false);
uji("apakahPrima(97)", apakahPrima(97), true);
uji("primaSampai(20)", primaSampai(20), [2, 3, 5, 7, 11, 13, 17, 19]);
uji("primaSampai(1)", primaSampai(1), []);
