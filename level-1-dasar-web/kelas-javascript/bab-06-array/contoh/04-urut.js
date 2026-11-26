const angka = [10, 9, 100, 1];
console.log([...angka].sort());                  // jebakan!
console.log([...angka].sort((a, b) => a - b));   // naik
console.log([...angka].sort((a, b) => b - a));   // turun

const judul = ["bumi", "Ayat", "cinta"];
console.log([...judul].sort((a, b) => a.localeCompare(b)));
