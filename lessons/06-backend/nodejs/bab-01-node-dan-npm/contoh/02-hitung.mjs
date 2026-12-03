// node 02-hitung.mjs 3 1000  ->  denda 3 hari x Rp1000
const [hari, tarif] = process.argv.slice(2).map(Number);

if (!Number.isInteger(hari) || !Number.isInteger(tarif)) {
  console.error("Cara pakai: node 02-hitung.mjs <hari> <tarif>");
  process.exit(1);           // kode keluar selain 0 = gagal
}

console.log(`Denda: Rp${hari * tarif}`);
