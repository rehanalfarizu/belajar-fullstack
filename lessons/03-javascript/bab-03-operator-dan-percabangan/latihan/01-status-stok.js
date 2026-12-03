/*
  JavaScript Bab 3 · Level 1: Status stok

  Lengkapi fungsi statusStok(stok): kembalikan "habis" kalau stok 0, "tinggal sedikit" kalau 1
  sampai 3, dan "tersedia" kalau lebih dari 3.

  Jalankan dari folder repo:
    node lessons/03-javascript/bab-03-operator-dan-percabangan/latihan/01-status-stok.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

function statusStok(stok) {
  if (stok === 0) {
    return "habis";
  } else if (stok >= 1 && stok <= 3) {
    return "tinggal sedikit";
  } else {
    return "tersedia";
  }
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("statusStok(0)", statusStok(0), "habis");
uji("statusStok(1)", statusStok(1), "tinggal sedikit");
uji("statusStok(3)", statusStok(3), "tinggal sedikit");
uji("statusStok(4)", statusStok(4), "tersedia");
uji("statusStok(50)", statusStok(50), "tersedia");
