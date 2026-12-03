// Tunjukkan kapan tipe berubah dan mengapa Boolean dari teks berisi angka nol berbeda dari Boolean angka nol.
const raw = "0";
const value = Number(raw);
console.log(typeof raw);
console.log(value === 0);
console.log(Boolean(raw));
