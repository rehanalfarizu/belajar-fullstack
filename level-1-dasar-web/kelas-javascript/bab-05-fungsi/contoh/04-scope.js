const kampus = "Amikom";         // global: terlihat di mana-mana

function cetak() {
  const ruang = "Lantai 2";      // lokal: hanya di dalam fungsi ini
  console.log(kampus, ruang);
}

cetak();
console.log(typeof ruang);      // ruang tidak dikenal di luar
