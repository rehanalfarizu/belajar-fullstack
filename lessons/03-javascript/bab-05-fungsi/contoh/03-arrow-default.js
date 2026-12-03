// arrow function: cara singkat menulis fungsi
const kuadrat = (n) => n * n;

// nilai bawaan parameter
const sapa = (nama = "Tamu") => `Halo, ${nama}!`;

console.log(kuadrat(4));
console.log(sapa("Sari"));
console.log(sapa());
