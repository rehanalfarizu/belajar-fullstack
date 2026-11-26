/*
  JavaScript Bab 14 · Level 3: Memproses data yang kotor

  Data dari "sistem lama" berisi baris teks "nama;nominal", dan sebagian rusak. Lengkapi
  proses(baris) yang mengembalikan { valid: [...], ditolak: [...] }. Baris valid menjadi objek
  { nama, nominal } (nama di-trim, nominal number bulat > 0). Baris rusak masuk ditolak
  sebagai { baris: nomorBaris, alasan } (nomor mulai dari 1). Satu baris rusak tidak boleh
  menghentikan baris lain. Alasan yang diuji: "format salah", "nama kosong", "nominal tidak
  valid".

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-14-error-dan-debugging/latihan/03-data-kotor.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

function proses(baris) {
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
const masukan = ["Sari;50000", "Dodi;abc", "rusak", " ;1000", "Rina ; 25000 ", "Budi;-5", "Ani;12.5"];
const h = proses(masukan);
uji("valid", h.valid, [{ nama: "Sari", nominal: 50000 }, { nama: "Rina", nominal: 25000 }]);
uji("ditolak", h.ditolak, [
  { baris: 2, alasan: "nominal tidak valid" },
  { baris: 3, alasan: "format salah" },
  { baris: 4, alasan: "nama kosong" },
  { baris: 6, alasan: "nominal tidak valid" },
  { baris: 7, alasan: "nominal tidak valid" },
]);
uji("kosong", proses([]), { valid: [], ditolak: [] });
