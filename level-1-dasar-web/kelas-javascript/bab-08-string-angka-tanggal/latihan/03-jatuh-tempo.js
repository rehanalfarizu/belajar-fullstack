/*
  JavaScript Bab 8 · Level 3: Jatuh tempo dan denda

  Lengkapi jatuhTempo(tanggalPinjam, lamaHari) yang mengembalikan objek Date baru (tanggal
  pinjam jangan diubah), dan hariTerlambat(jatuhTempo, tanggalKembali) yang mengembalikan
  jumlah hari terlambat (0 kalau tidak terlambat). Lalu teksJatuhTempo(tanggal) yang
  menghasilkan misalnya "Kamis, 3 Desember 2026". Cari sendiri opsi weekday di dokumentasi
  toLocaleDateString (MDN).

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-08-string-angka-tanggal/latihan/03-jatuh-tempo.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

function jatuhTempo(tanggalPinjam, lamaHari) {
}

function hariTerlambat(jatuhTempo, tanggalKembali) {
}

function teksJatuhTempo(tanggal) {
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
const pinjam = new Date(2026, 10, 26);
const tempo = jatuhTempo(pinjam, 7);
uji("jatuh tempo", tempo.toDateString(), new Date(2026, 11, 3).toDateString());
uji("tanggal pinjam tidak berubah", pinjam.getDate(), 26);
uji("terlambat 5 hari", hariTerlambat(tempo, new Date(2026, 11, 8)), 5);
uji("tidak terlambat", hariTerlambat(tempo, new Date(2026, 11, 1)), 0);
uji("teks", teksJatuhTempo(tempo), "Kamis, 3 Desember 2026");
