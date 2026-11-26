/*
  JavaScript Bab 14 · Level 2: Tiga bug

  Fungsi laporan di bawah punya tiga bug. Untuk setiap bug, tulis di jawaban.md: gejala (uji
  mana yang gagal), dua dugaan, bukti (log/breakpoint), dan perbaikan. Perbaiki satu per satu.

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-14-error-dan-debugging/latihan/02-tiga-bug.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

function laporan(transaksi) {
  const hasil = { masuk: 0, keluar: 0, terbesar: 0 };
  for (const t of transaksi) {
    if (t.jenis = "masuk") {
      hasil.masuk += t.nominal;
    } else {
      hasil.keluar += t.nominal;
    }
    if (t.nominal > hasil.terbesar) {
      hasil.terbesar = t;
    }
  }
  hasil.saldo = hasil.masuk + hasil.keluar;
  return hasil;
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
const data = [
  { jenis: "masuk", nominal: 50000 },
  { jenis: "keluar", nominal: 20000 },
  { jenis: "masuk", nominal: 30000 },
];
uji("laporan", laporan(data), { masuk: 80000, keluar: 20000, terbesar: 50000, saldo: 60000 });
uji("kosong", laporan([]), { masuk: 0, keluar: 0, terbesar: 0, saldo: 0 });
