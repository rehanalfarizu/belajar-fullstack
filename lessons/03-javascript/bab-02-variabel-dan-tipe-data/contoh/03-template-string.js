const judul = "Bumi Manusia";
const stok = 2;

// cara lama: menyambung dengan +
console.log("Buku " + judul + " tersisa " + stok + " eksemplar.");

// template string: backtick ` dan ${...}
console.log(`Buku ${judul} tersisa ${stok} eksemplar.`);
console.log(`Kalau dua dipinjam, tersisa ${stok - 2}.`);
