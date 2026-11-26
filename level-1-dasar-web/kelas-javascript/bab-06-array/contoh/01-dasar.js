const rak = ["Laskar Pelangi", "Bumi Manusia", "Negeri 5 Menara"];

console.log(rak[0]);          // indeks dimulai dari 0
console.log(rak[2]);
console.log(rak[5]);          // tidak ada
console.log(rak.length);

rak.push("Sapiens");          // tambah di akhir
console.log(rak);

const terakhir = rak.pop();   // ambil dan hapus yang terakhir
console.log(terakhir, rak.length);

console.log(rak.includes("Bumi Manusia"));
console.log(rak.indexOf("Negeri 5 Menara"));
