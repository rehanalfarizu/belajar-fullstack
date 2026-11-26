/*
  JavaScript Bab 5 · Level 3: Fungsi sebagai nilai

  Di JavaScript, fungsi adalah nilai: bisa disimpan di variabel dan dikirim sebagai argumen.

  1. Lengkapi ulangi(n, aksi) yang memanggil fungsi aksi(i) untuk i dari 1 sampai n, dan
  mengembalikan array berisi semua hasilnya.
  2. Lengkapi buatPengali(faktor) yang mengembalikan fungsi baru: fungsi itu menerima angka
  dan mengembalikan angka × faktor.

  Tulis di jawaban.md bagaimana fungsi yang dikembalikan buatPengali masih "ingat" nilai
  faktor (cari kata kunci: *closure*).

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-05-fungsi/latihan/03-ulangi.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

function ulangi(n, aksi) {
}

function buatPengali(faktor) {
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("ulangi 3 kali kuadrat", ulangi(3, (i) => i * i), [1, 4, 9]);
uji("ulangi 0 kali", ulangi(0, (i) => i), []);
const kaliDua = buatPengali(2);
const kaliSepuluh = buatPengali(10);
uji("kaliDua(7)", kaliDua(7), 14);
uji("kaliSepuluh(7)", kaliSepuluh(7), 70);
uji("gabungan", ulangi(3, buatPengali(5)), [5, 10, 15]);
