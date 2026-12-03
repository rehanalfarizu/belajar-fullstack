const pinjam = new Date(2026, 10, 26);          // bulan mulai dari 0: 10 = November
console.log(pinjam.getFullYear(), pinjam.getMonth(), pinjam.getDate());

const jatuhTempo = new Date(pinjam);
jatuhTempo.setDate(jatuhTempo.getDate() + 7);    // tambah 7 hari, otomatis ganti bulan
console.log(jatuhTempo.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }));

const kembali = new Date(2026, 11, 8);
const selisihMs = kembali - jatuhTempo;
const hariTerlambat = Math.round(selisihMs / (1000 * 60 * 60 * 24));
console.log("Terlambat", hariTerlambat, "hari");
