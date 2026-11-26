/*
  JavaScript Bab 13 · Level 2: Ambil dengan batas waktu dan coba ulang

  Lengkapi cobaUlang(tugas, kali): jalankan fungsi async tugas(). Kalau gagal, coba lagi
  sampai kali kali total. Kalau semua gagal, lempar error terakhir. Kalau berhasil, kembalikan
  hasilnya. Lalu tunggu(ms) yang mengembalikan Promise yang selesai setelah ms milidetik.

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-13-asynchronous-dan-fetch/latihan/02-coba-ulang.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

function tunggu(ms) {
}

async function cobaUlang(tugas, kali) {
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
function buatTugas(gagalSebanyak) {
  let percobaan = 0;
  return async () => {
    percobaan++;
    await tunggu(5);
    if (percobaan <= gagalSebanyak) throw new Error(`gagal ke-${percobaan}`);
    return `berhasil di percobaan ${percobaan}`;
  };
}

(async () => {
  uji("berhasil langsung", await cobaUlang(buatTugas(0), 3), "berhasil di percobaan 1");
  uji("berhasil di ke-3", await cobaUlang(buatTugas(2), 3), "berhasil di percobaan 3");
  let pesan = null;
  try {
    await cobaUlang(buatTugas(5), 3);
  } catch (e) {
    pesan = e.message;
  }
  uji("gagal semua, error terakhir", pesan, "gagal ke-3");
  const mulai = Date.now();
  await tunggu(50);
  uji("tunggu sekitar 50 ms", Date.now() - mulai >= 45, true);
})();
