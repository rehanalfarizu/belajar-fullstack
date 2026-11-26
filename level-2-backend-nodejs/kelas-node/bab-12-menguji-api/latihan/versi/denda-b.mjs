const TARIF = { mahasiswa: 1000, dosen: 1000 };
const MAKS = 20000;

export function hitungDenda(hari, jenis = "mahasiswa") {
  if (!Number.isInteger(hari)) throw new Error("hari harus bilangan bulat");
  if (!(jenis in TARIF)) throw new Error(`jenis tidak dikenal: ${jenis}`);
  if (hari <= 0) return 0;
  return Math.min(hari * TARIF[jenis], MAKS);
}
