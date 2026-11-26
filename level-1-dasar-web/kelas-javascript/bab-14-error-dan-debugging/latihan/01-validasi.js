/*
  JavaScript Bab 14 · Level 1: Lempar error yang jelas

  Lengkapi bagiRata(total, orang) yang membagi tagihan. Lempar Error dengan pesan persis
  "Jumlah orang harus bilangan bulat positif" kalau orang bukan bilangan bulat ≥ 1, dan "Total
  tidak boleh negatif" kalau total < 0. Hasil dibulatkan ke atas (Math.ceil).

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-14-error-dan-debugging/latihan/01-validasi.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

function bagiRata(total, orang) {
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
function pesanError(fn) {
  try {
    fn();
    return null;
  } catch (e) {
    return e.message;
  }
}
uji("100000 / 3", bagiRata(100000, 3), 33334);
uji("orang 0", pesanError(() => bagiRata(1000, 0)), "Jumlah orang harus bilangan bulat positif");
uji("orang 2.5", pesanError(() => bagiRata(1000, 2.5)), "Jumlah orang harus bilangan bulat positif");
uji("total negatif", pesanError(() => bagiRata(-5, 2)), "Total tidak boleh negatif");
