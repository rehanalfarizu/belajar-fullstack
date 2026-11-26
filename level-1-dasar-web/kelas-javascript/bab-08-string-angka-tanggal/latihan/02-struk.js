/*
  JavaScript Bab 8 · Level 2: Format struk

  Lengkapi formatRupiah(n) yang menghasilkan teks seperti Rp 1.250.000 dengan
  Intl.NumberFormat (tanpa angka desimal), lalu ganti spasi khusus di hasilnya dengan spasi
  biasa (petunjuk: replace(/\s/, " ")). Lalu barisStruk(nama, jumlah, harga) yang menghasilkan
  "Kopi susu x2 = Rp 36.000".

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-08-string-angka-tanggal/latihan/02-struk.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

function formatRupiah(n) {
}

function barisStruk(nama, jumlah, harga) {
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("formatRupiah(1250000)", formatRupiah(1250000), "Rp 1.250.000");
uji("formatRupiah(500)", formatRupiah(500), "Rp 500");
uji("barisStruk", barisStruk("Kopi susu", 2, 18000), "Kopi susu x2 = Rp 36.000");
