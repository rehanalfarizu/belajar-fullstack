/*
  JavaScript Bab 7 · Level 2: Kelompokkan

  Lengkapi hitungPerKategori(k) yang mengembalikan objek jumlah buku per kategori, misalnya {
  fiksi: 2, nonfiksi: 1 }. Lalu kelompokkan(k) yang mengembalikan objek berisi array judul per
  kategori. Petunjuk: mulai dari objek kosong {}, dan pakai obj[kategori] karena nama
  kategorinya ada di variabel.

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-07-objek/latihan/02-kelompok.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

const katalog = [
  { judul: "Laskar Pelangi", kategori: "fiksi" },
  { judul: "Sapiens", kategori: "nonfiksi" },
  { judul: "Bumi Manusia", kategori: "fiksi" },
  { judul: "Kamus Besar", kategori: "referensi" },
];

function hitungPerKategori(k) {
}

function kelompokkan(k) {
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("hitungPerKategori", hitungPerKategori(katalog), { fiksi: 2, nonfiksi: 1, referensi: 1 });
uji("kelompokkan", kelompokkan(katalog), { fiksi: ["Laskar Pelangi", "Bumi Manusia"], nonfiksi: ["Sapiens"], referensi: ["Kamus Besar"] });
uji("katalog kosong", hitungPerKategori([]), {});
