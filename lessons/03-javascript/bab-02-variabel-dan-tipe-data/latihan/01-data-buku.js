/*
  JavaScript Bab 2 · Level 1: Data buku

  Buat variabel judul ("Negeri 5 Menara"), penulis ("Ahmad Fuadi"), tahun (2009), dan tersedia
  (true) dengan const. Lalu buat variabel kalimat berisi template string persis: Negeri 5
  Menara karya Ahmad Fuadi (2009).

  Jalankan dari folder repo:
    node lessons/03-javascript/bab-02-variabel-dan-tipe-data/latihan/01-data-buku.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====
const judul = "Negeri 5 Menara";
const penulis = "Ahmad Fuadi";
const tahun = 2009;
const tersedia = true;
const kalimat = `${judul} karya ${penulis} (${tahun})`;
// buat variabel di sini

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("judul", judul, "Negeri 5 Menara");
uji("tahun bertipe number", typeof tahun, "number");
uji("tersedia", tersedia, true);
uji("kalimat", kalimat, "Negeri 5 Menara karya Ahmad Fuadi (2009)");
