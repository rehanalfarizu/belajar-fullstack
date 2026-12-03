/*
  JavaScript Bab 3 · Pemanasan: Ketik ulang contoh

  Ketik ulang contoh/02-if-else.js. Tambahkan pemanggilan untuk 7 dan 8, tebak dulu hasilnya.

  Selesai kalau:
  - Tebakan untuk 7 dan 8 benar.
*/

function cekDenda(hariTerlambat) {
  if (hariTerlambat <= 0) {
    console.log(`${hariTerlambat} hari: tidak ada denda`);
  } else if (hariTerlambat <= 7) {
    console.log(`${hariTerlambat} hari: denda Rp${hariTerlambat * 1000}`);
  } else {
    console.log(`${hariTerlambat} hari: denda maksimal Rp10000, keanggotaan dibekukan`);
  }
}

cekDenda(0);
cekDenda(3);
cekDenda(7);
cekDenda(8);
cekDenda(12);
