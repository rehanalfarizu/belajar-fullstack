/*
  JavaScript Bab 4 · Level 1: Jumlah dan rata-rata

  Lengkapi jumlahSampai(n) yang mengembalikan 1 + 2 + ... + n memakai for. Kalau n kurang dari
  1, kembalikan 0.

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-04-perulangan/latihan/01-jumlah.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

function jumlahSampai(n) {
  // pola akumulator
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("jumlahSampai(1)", jumlahSampai(1), 1);
uji("jumlahSampai(10)", jumlahSampai(10), 55);
uji("jumlahSampai(100)", jumlahSampai(100), 5050);
uji("jumlahSampai(0)", jumlahSampai(0), 0);
