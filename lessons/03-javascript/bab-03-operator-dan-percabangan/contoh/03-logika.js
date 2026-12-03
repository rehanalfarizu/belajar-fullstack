const punyaKartu = true;
const sedangMeminjam = 3;
const batasPinjam = 3;

const bolehPinjam = punyaKartu && sedangMeminjam < batasPinjam;
console.log("Boleh pinjam?", bolehPinjam);

const hari = "Minggu";
const libur = hari === "Sabtu" || hari === "Minggu";
console.log("Libur?", libur);

// operator ternary: pilih salah satu dari dua nilai
const status = libur ? "tutup" : "buka";
console.log(`Hari ${hari} perpustakaan ${status}`);
