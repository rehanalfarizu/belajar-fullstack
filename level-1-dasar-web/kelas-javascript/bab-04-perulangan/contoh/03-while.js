// tabungan 100000, tambah 10% per bulan: kapan mencapai 150000?
let saldo = 100000;
let bulan = 0;

while (saldo < 150000) {
  saldo = saldo * 1.1;
  bulan++;
}

console.log(`Bulan ke-${bulan}, saldo ${Math.round(saldo)}`);
