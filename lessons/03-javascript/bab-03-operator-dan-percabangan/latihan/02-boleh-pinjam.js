/*
  JavaScript Bab 3 · Level 2: Boleh pinjam?

  Lengkapi bolehPinjam(punyaKartu, sedangDipinjam, punyaDenda). Aturan: harus punya kartu,
  sedang meminjam kurang dari 3 buku, dan tidak punya denda. Kembalikan true atau false.
  Usahakan cukup satu baris return.

  Jalankan dari folder repo:
    node lessons/03-javascript/bab-03-operator-dan-percabangan/latihan/02-boleh-pinjam.js

  Selesai kalau: semua baris uji di bawah menampilkan LULUS.
*/

// ===== Tulis kodemu di bawah ini =====

function bolehPinjam(punyaKartu, sedangDipinjam, punyaDenda) {
  // return ...
  return punyaKartu && sedangDipinjam < 3 && !punyaDenda;
}

// ===== Uji otomatis (jangan diubah) =====
function uji(nama, hasil, harap) {
  const ok = JSON.stringify(hasil) === JSON.stringify(harap);
  console.log((ok ? "LULUS " : "GAGAL ") + nama +
    (ok ? "" : "\n      dapat:    " + JSON.stringify(hasil) + "\n      harusnya: " + JSON.stringify(harap)));
}
uji("semua syarat terpenuhi", bolehPinjam(true, 0, false), true);
uji("tanpa kartu", bolehPinjam(false, 0, false), false);
uji("sudah pinjam 3", bolehPinjam(true, 3, false), false);
uji("pinjam 2", bolehPinjam(true, 2, false), true);
uji("ada denda", bolehPinjam(true, 1, true), false);
