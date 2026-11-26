/*
  JavaScript Bab 5 · Level 1: Konversi suhu

  Buat dua fungsi: celsiusKeFahrenheit(c) (rumus c × 9 / 5 + 32) dengan function, dan
  fahrenheitKeCelsius(f) (rumus (f − 32) × 5 / 9) dengan arrow function.

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-05-fungsi/latihan/01-suhu.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

// buat kedua fungsi di sini

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("0°C", celsiusKeFahrenheit(0), 32);
uji("100°C", celsiusKeFahrenheit(100), 212);
uji("212°F", fahrenheitKeCelsius(212), 100);
uji("-40 sama di keduanya", fahrenheitKeCelsius(-40), -40);
