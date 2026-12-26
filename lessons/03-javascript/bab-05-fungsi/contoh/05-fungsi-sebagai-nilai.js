// fungsi disimpan di variabel, lalu dikirim sebagai argumen
const beriTanda = (teks) => `${teks}!`;

function pakaiDuaKali(teks, aksi) {
  return aksi(aksi(teks));
}

console.log(pakaiDuaKali("Halo", beriTanda));

// fungsi yang mengembalikan fungsi baru
function buatPenyapa(salam) {
  return (nama) => `${salam}, ${nama}`;
}

const sapaPagi = buatPenyapa("Selamat pagi");
const sapaMalam = buatPenyapa("Selamat malam");
console.log(sapaPagi("Sari"));
console.log(sapaMalam("Dodi"));
