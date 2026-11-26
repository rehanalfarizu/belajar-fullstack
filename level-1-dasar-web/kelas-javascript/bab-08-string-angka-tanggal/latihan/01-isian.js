/*
  JavaScript Bab 8 · Level 1: Rapikan isian

  Lengkapi rapikanNama(teks): buang spasi di awal dan akhir, ganti spasi berlebih di tengah
  menjadi satu (petunjuk: split(" ") lalu filter yang tidak kosong, lalu join), dan jadikan
  setiap kata diawali huruf besar sisanya kecil. Lalu inisial(nama) yang mengembalikan huruf
  awal setiap kata, misalnya "Rehan Alfarizi" → "RA".

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-08-string-angka-tanggal/latihan/01-isian.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

function rapikanNama(teks) {
}

function inisial(nama) {
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("spasi dan huruf", rapikanNama("  rEHAN    alfarizi "), "Rehan Alfarizi");
uji("satu kata", rapikanNama("sari"), "Sari");
uji("inisial", inisial("Rehan Alfarizi"), "RA");
uji("inisial tiga kata", inisial("Andrea Hirata Seman"), "AHS");
