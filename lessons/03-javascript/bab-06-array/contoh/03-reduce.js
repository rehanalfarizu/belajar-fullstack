const harga = [85000, 120000, 45000];

// reduce: ringkas seluruh isi menjadi SATU nilai
const total = harga.reduce((jumlah, h) => jumlah + h, 0);
console.log(total);

// sama dengan pola akumulator di bab 4:
let total2 = 0;
for (const h of harga) {
  total2 = total2 + h;
}
console.log(total2);
