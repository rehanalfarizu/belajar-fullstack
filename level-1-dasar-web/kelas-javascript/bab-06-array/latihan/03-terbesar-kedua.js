/*
  JavaScript Bab 6 · Level 3: Terbesar kedua dan duplikat

  1. terbesarKedua(daftar): nilai terbesar kedua yang berbeda dari yang terbesar, dengan satu
  kali telusur (satu perulangan, tanpa sort). Kalau tidak ada, kembalikan null.
  2. adaDuplikat(daftar): true kalau ada nilai yang muncul lebih dari sekali.

  Tulis tabel telusur terbesarKedua([5, 9, 7, 9]) di jawaban.md sebelum menulis kode.

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-06-array/latihan/03-terbesar-kedua.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

function terbesarKedua(daftar) {
}

function adaDuplikat(daftar) {
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("[5, 9, 7, 9]", terbesarKedua([5, 9, 7, 9]), 7);
uji("[3, 1]", terbesarKedua([3, 1]), 1);
uji("[4, 4, 4]", terbesarKedua([4, 4, 4]), null);
uji("[]", terbesarKedua([]), null);
uji("[-2, -5, -1]", terbesarKedua([-2, -5, -1]), -2);
uji("adaDuplikat([1, 2, 3])", adaDuplikat([1, 2, 3]), false);
uji("adaDuplikat([1, 2, 1])", adaDuplikat([1, 2, 1]), true);
