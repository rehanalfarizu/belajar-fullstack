// menjumlahkan 1 sampai 10
let total = 0;
for (let angka = 1; angka <= 10; angka++) {
  total = total + angka;
}
console.log("Total:", total);

// menghitung berapa angka genap dari 1 sampai 10
let jumlahGenap = 0;
for (let angka = 1; angka <= 10; angka++) {
  if (angka % 2 === 0) {
    jumlahGenap++;
  }
}
console.log("Jumlah genap:", jumlahGenap);
