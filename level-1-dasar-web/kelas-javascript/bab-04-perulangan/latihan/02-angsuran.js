/*
  JavaScript Bab 4 · Level 2: Jadwal angsuran

  Lengkapi jadwalAngsuran(utang, angsuran) yang mengembalikan array sisa utang setelah setiap
  pembayaran, sampai lunas. Sisa tidak boleh negatif. Contoh: utang 100, angsuran 30 → [70,
  40, 10, 0]. Petunjuk: buat array kosong const hasil = [];, lalu tambahkan isi dengan
  hasil.push(nilai). Pakai while.

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-04-perulangan/latihan/02-angsuran.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

function jadwalAngsuran(utang, angsuran) {
  const hasil = [];
  // tulis perulangan di sini
  return hasil;
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("100 per 30", jadwalAngsuran(100, 30), [70, 40, 10, 0]);
uji("90 per 30", jadwalAngsuran(90, 30), [60, 30, 0]);
uji("50 per 100", jadwalAngsuran(50, 100), [0]);
uji("0 per 10", jadwalAngsuran(0, 10), []);
