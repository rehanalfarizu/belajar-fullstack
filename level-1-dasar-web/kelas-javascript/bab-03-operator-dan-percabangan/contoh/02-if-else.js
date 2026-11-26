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
cekDenda(12);
