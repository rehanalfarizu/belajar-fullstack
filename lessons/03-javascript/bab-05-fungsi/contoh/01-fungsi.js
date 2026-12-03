function hitungDenda(hari, tarif) {
  const denda = hari * tarif;
  return denda;
}

const dendaSari = hitungDenda(3, 1000);
const dendaDodi = hitungDenda(10, 500);

console.log(dendaSari, dendaDodi);
console.log(hitungDenda(2, 1000) + hitungDenda(1, 1000));
