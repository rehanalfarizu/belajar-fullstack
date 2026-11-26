/*
  JavaScript Bab 12 · Level 1: Simpan dan muat dengan aman

  Node tidak punya localStorage, jadi uji di bawah memberi objek pengganti gudang dengan
  method getItem dan setItem yang sama. Lengkapi simpanData(gudang, kunci, data) dan
  muatData(gudang, kunci, bawaan) yang mengembalikan bawaan kalau kunci belum ada atau datanya
  rusak. Fungsi yang menerima "gudang" sebagai parameter seperti ini mudah diuji.

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-12-json-dan-localstorage/latihan/01-penyimpan.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

function simpanData(gudang, kunci, data) {
}

function muatData(gudang, kunci, bawaan) {
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
function buatGudang() {
  const isi = {};
  return { getItem: (k) => (k in isi ? isi[k] : null), setItem: (k, v) => { isi[k] = String(v); } };
}
const g = buatGudang();
uji("belum ada", muatData(g, "buku", []), []);
simpanData(g, "buku", [{ judul: "Sapiens" }]);
uji("tersimpan sebagai teks", g.getItem("buku"), '[{"judul":"Sapiens"}]');
uji("dimuat kembali", muatData(g, "buku", []), [{ judul: "Sapiens" }]);
g.setItem("rusak", "{salah");
uji("data rusak", muatData(g, "rusak", { ok: false }), { ok: false });
