/*
  JavaScript Bab 7 · Level 3: Pinjam tanpa mengubah data asli

  Lengkapi pinjam(katalog, judul) yang mengembalikan katalog baru di mana stok buku itu
  berkurang 1. Aturan: katalog asli tidak boleh berubah (pakai map dan spread); kalau buku
  tidak ditemukan atau stoknya 0, kembalikan katalog yang sama (boleh salinan) tanpa
  perubahan. Tulis di jawaban.md kenapa "tidak mengubah data asli" penting (petunjuk: React di
  Kelas React bergantung pada ini).

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-07-objek/latihan/03-pinjam.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

const katalog = [
  { judul: "Laskar Pelangi", stok: 1 },
  { judul: "Sapiens", stok: 0 },
];

function pinjam(katalog, judul) {
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
const sesudah = pinjam(katalog, "Laskar Pelangi");
uji("stok berkurang", sesudah, [{ judul: "Laskar Pelangi", stok: 0 }, { judul: "Sapiens", stok: 0 }]);
uji("katalog asli utuh", katalog, [{ judul: "Laskar Pelangi", stok: 1 }, { judul: "Sapiens", stok: 0 }]);
uji("stok 0 tidak berubah", pinjam(katalog, "Sapiens"), katalog);
uji("tidak ditemukan", pinjam(katalog, "Tidak Ada"), katalog);
uji("objek buku juga baru", sesudah[0] !== katalog[0], true);
