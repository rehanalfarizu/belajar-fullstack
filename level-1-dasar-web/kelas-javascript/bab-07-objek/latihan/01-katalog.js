/*
  JavaScript Bab 7 · Level 1: Ringkasan katalog

  Dengan array katalog, lengkapi: judulTersedia(k) (array judul yang stoknya > 0),
  cariPenulis(k, nama) (array judul karya penulis itu), dan totalNilai(k) (jumlah harga × stok
  semua buku).

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-07-objek/latihan/01-katalog.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

const katalog = [
  { judul: "Laskar Pelangi", penulis: "Andrea Hirata", harga: 85000, stok: 3 },
  { judul: "Sang Pemimpi", penulis: "Andrea Hirata", harga: 75000, stok: 0 },
  { judul: "Sapiens", penulis: "Yuval Noah Harari", harga: 150000, stok: 2 },
];

function judulTersedia(k) {
}

function cariPenulis(k, nama) {
}

function totalNilai(k) {
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("judulTersedia", judulTersedia(katalog), ["Laskar Pelangi", "Sapiens"]);
uji("cariPenulis Andrea", cariPenulis(katalog, "Andrea Hirata"), ["Laskar Pelangi", "Sang Pemimpi"]);
uji("cariPenulis tidak ada", cariPenulis(katalog, "Tere Liye"), []);
uji("totalNilai", totalNilai(katalog), 555000);
