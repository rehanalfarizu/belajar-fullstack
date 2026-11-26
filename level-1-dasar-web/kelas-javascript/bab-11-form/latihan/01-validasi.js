/*
  JavaScript Bab 11 · Level 1: Validasi murni (diuji dengan Node)

  Lengkapi validasiPinjam(data) untuk form peminjaman. data berisi nama, nim, dan jumlah
  (semua string). Kembalikan objek error, kosong {} kalau semua benar. Aturan: nama minimal 3
  karakter setelah trim; NIM berformat 22.11.4567 (petunjuk:
  /^\d{2}\.\d{2}\.\d{4}$/.test(nim)); jumlah angka bulat 1 sampai 3. Pesan error bebas, yang
  diuji hanya nama kuncinya.

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-11-form/latihan/01-validasi.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

function validasiPinjam(data) {
  const error = {};
  // tulis aturan di sini
  return error;
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
const kunci = (o) => Object.keys(o).sort();
uji("semua benar", kunci(validasiPinjam({ nama: "Sari", nim: "22.11.4567", jumlah: "2" })), []);
uji("semua salah", kunci(validasiPinjam({ nama: "  S ", nim: "2211", jumlah: "5" })), ["jumlah", "nama", "nim"]);
uji("jumlah bukan angka", kunci(validasiPinjam({ nama: "Sari", nim: "22.11.4567", jumlah: "dua" })), ["jumlah"]);
uji("jumlah desimal", kunci(validasiPinjam({ nama: "Sari", nim: "22.11.4567", jumlah: "1.5" })), ["jumlah"]);
uji("pesan berupa string", typeof validasiPinjam({ nama: "", nim: "", jumlah: "" }).nama, "string");
