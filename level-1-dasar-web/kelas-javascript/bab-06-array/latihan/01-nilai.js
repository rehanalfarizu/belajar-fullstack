/*
  JavaScript Bab 6 · Level 1: Nilai mahasiswa

  Array nilai berisi nilai ujian. Lengkapi empat fungsi: rataRata(daftar), tertinggi(daftar)
  (tanpa Math.max, pakai perulangan atau reduce), jumlahLulus(daftar) (nilai ≥ 60), dan
  tambahBonus(daftar, bonus) yang mengembalikan array baru dengan setiap nilai ditambah bonus
  tapi maksimal 100.

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-06-array/latihan/01-nilai.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

const nilai = [78, 45, 90, 60, 100, 55];

function rataRata(daftar) {
}

function tertinggi(daftar) {
}

function jumlahLulus(daftar) {
}

function tambahBonus(daftar, bonus) {
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("rataRata", rataRata(nilai), 71.33333333333333);
uji("tertinggi", tertinggi(nilai), 100);
uji("jumlahLulus", jumlahLulus(nilai), 4);
uji("tambahBonus 5", tambahBonus(nilai, 5), [83, 50, 95, 65, 100, 60]);
uji("array asli tidak berubah", nilai, [78, 45, 90, 60, 100, 55]);
