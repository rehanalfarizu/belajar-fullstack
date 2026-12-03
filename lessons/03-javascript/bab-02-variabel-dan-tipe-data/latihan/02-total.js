/*
  JavaScript Bab 2 · Level 2: Total dari isian form

  Variabel isianHarga dan isianJumlah di bawah berasal dari form, jadi berbentuk string. Buat
  variabel total berisi harga × jumlah dalam bentuk number, dan pesan berisi Total: Rp45000
  (tanpa titik ribuan dulu, itu bab 8).

  Jalankan dari folder repo:
    node lessons/03-javascript/bab-02-variabel-dan-tipe-data/latihan/02-total.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

const isianHarga = "15000";
const isianJumlah = "3";
const total = Number(isianHarga) * Number(isianJumlah);
const pesan = `Total: Rp${total}`;

// buat total dan pesan di sini

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("total", total, 45000);
uji("total bertipe number", typeof total, "number");
uji("pesan", pesan, "Total: Rp45000");
