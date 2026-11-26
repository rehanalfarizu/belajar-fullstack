/*
  JavaScript Bab 15 · Level 2: Class Rekening

  Buat class Rekening dengan saldo privat #saldo (awal dari constructor, default 0), method
  setor(n) dan tarik(n) yang melempar Error("Nominal harus positif") untuk n ≤ 0 dan
  Error("Saldo tidak cukup") kalau saldo kurang, getter saldo, dan method riwayat() yang
  mengembalikan salinan array riwayat { jenis, nominal }.

  Jalankan dari folder repo:
    node level-1-dasar-web/kelas-javascript/bab-15-modul-dan-class/latihan/02-rekening.mjs

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

class Rekening {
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
const r = new Rekening(100000);
r.setor(50000);
r.tarik(30000);
uji("saldo", r.saldo, 120000);
uji("tarik kebanyakan", pesanError(() => r.tarik(999999)), "Saldo tidak cukup");
uji("setor negatif", pesanError(() => r.setor(-1)), "Nominal harus positif");
uji("saldo tetap", r.saldo, 120000);
uji("riwayat", r.riwayat(), [{ jenis: "setor", nominal: 50000 }, { jenis: "tarik", nominal: 30000 }]);
r.riwayat().push({ jenis: "palsu", nominal: 1 });
uji("riwayat tidak bisa diubah dari luar", r.riwayat().length, 2);
uji("saldo awal default", new Rekening().saldo, 0);
