export function hitungDenda(hari, tarif = 1000) {
  return Math.max(hari, 0) * tarif;
}
