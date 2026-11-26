/*
  JavaScript Bab 2 · Level 3: Tebak tipe dan nilai

  Untuk setiap variabel hasilA sampai hasilF, isi tebakanA sampai tebakanF dengan nilai yang
  kamu kira tanpa menjalankan kode dulu. Baru setelah semua diisi, jalankan. Untuk tebakan
  yang salah, tulis di jawaban.md kenapa.

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-02-variabel-dan-tipe-data/latihan/03-tebak.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

const hasilA = "3" + 4 + 5;
const hasilB = 3 + 4 + "5";
const hasilC = "10" * "2";
const hasilD = Number("12px");
const hasilE = typeof `${1 + 1}`;
const hasilF = Boolean(" ");

// isi tebakanmu (ganti null)
const tebakanA = null;
const tebakanB = null;
const tebakanC = null;
const tebakanD = null;
const tebakanE = null;
const tebakanF = null;

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("A", tebakanA, hasilA);
uji("B", tebakanB, hasilB);
uji("C", tebakanC, hasilC);
uji("D (NaN tercetak null di JSON, tulis NaN)", String(tebakanD), String(hasilD));
uji("E", tebakanE, hasilE);
uji("F", tebakanF, hasilF);
