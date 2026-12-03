/*
  JavaScript Bab 3 · Level 3: Hitung denda dengan aturan bertingkat

  Lengkapi hitungDenda(hariTerlambat, jenisAnggota). Aturan:

  - Terlambat 0 hari atau kurang: denda 0.
  - Mahasiswa: Rp1.000 per hari. Dosen: Rp500 per hari.
  - Denda maksimal Rp20.000 untuk siapa pun.
  - Jenis anggota selain "mahasiswa" dan "dosen": kembalikan null.

  Tulis dulu tabel telusur di jawaban.md untuk semua kasus uji, baru tulis kode.

  Jalankan dari folder repo:
    node lessons/03-javascript/bab-03-operator-dan-percabangan/latihan/03-denda.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

function hitungDenda(hariTerlambat, jenisAnggota) {
  // tulis kodemu di sini
  let denda = 0;
  if (hariTerlambat <= 0) {
    return 0;
  }

  if (jenisAnggota === "mahasiswa") {
    return Math.min(hariTerlambat * 1000, 20000);
  } else if (jenisAnggota === "dosen") {
    return Math.min(hariTerlambat * 500, 20000);
  } else {
    return null;
  }
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("mahasiswa 0 hari", hitungDenda(0, "mahasiswa"), 0);
uji("mahasiswa 5 hari", hitungDenda(5, "mahasiswa"), 5000);
uji("dosen 5 hari", hitungDenda(5, "dosen"), 2500);
uji("mahasiswa 30 hari (maksimal)", hitungDenda(30, "mahasiswa"), 20000);
uji("dosen 40 hari (maksimal)", hitungDenda(40, "dosen"), 20000);
uji("dosen -2 hari", hitungDenda(-2, "dosen"), 0);
uji("jenis tidak dikenal", hitungDenda(5, "tamu"), null);
