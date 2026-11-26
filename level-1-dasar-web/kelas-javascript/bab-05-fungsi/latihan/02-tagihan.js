/*
  JavaScript Bab 5 · Level 2: Fungsi memakai fungsi

  Buat tiga fungsi kecil, lalu satu fungsi yang memakai ketiganya:

  - subtotal(harga, jumlah)
  - diskon(nilai, persen) mengembalikan besar potongannya
  - pajak(nilai) mengembalikan 11% dari nilai
  - totalTagihan(harga, jumlah, persenDiskon = 0): subtotal, dikurangi diskon, lalu ditambah
  pajak dari nilai setelah diskon. Bulatkan hasil akhir dengan Math.round.

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-05-fungsi/latihan/02-tagihan.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

// buat empat fungsi di sini

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("subtotal(10000, 3)", subtotal(10000, 3), 30000);
uji("diskon(30000, 10)", diskon(30000, 10), 3000);
uji("pajak(27000)", pajak(27000), 2970);
uji("totalTagihan(10000, 3, 10)", totalTagihan(10000, 3, 10), 29970);
uji("totalTagihan tanpa diskon", totalTagihan(5000, 2), 11100);
