/*
  JavaScript Bab 6 · Level 2: Rantai method

  Lengkapi totalBelanjaMahal(harga, batas): ambil harga yang lebih dari batas, beri diskon
  10%, lalu jumlahkan. Tulis dalam satu ekspresi berantai:
  harga.filter(...).map(...).reduce(...). Lalu lengkapi tigaTermurah(harga) yang mengembalikan
  tiga harga termurah dari kecil ke besar tanpa mengubah array aslinya.

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-06-array/latihan/02-rantai.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

const harga = [85000, 120000, 45000, 99000, 150000, 30000];

function totalBelanjaMahal(harga, batas) {
}

function tigaTermurah(harga) {
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("totalBelanjaMahal(harga, 90000)", totalBelanjaMahal(harga, 90000), 332100);
uji("tidak ada yang mahal", totalBelanjaMahal(harga, 999999), 0);
uji("tigaTermurah", tigaTermurah(harga), [30000, 45000, 85000]);
uji("harga asli utuh", harga, [85000, 120000, 45000, 99000, 150000, 30000]);
