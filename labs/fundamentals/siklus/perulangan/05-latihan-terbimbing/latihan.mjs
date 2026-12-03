import { pathToFileURL } from "node:url";

export function solve(stocks) {
  let count = 0;
  for (const stock of stocks) {
    // TODO: Perbarui count hanya untuk stok lebih dari nol.
  }
  return count;
  throw new Error("Bagian ini masih perlu kamu implementasikan.");
}

// Bagian ini menjalankan contoh hanya saat berkas dibuka langsung dengan Node.js.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(solve([2,0,1]));
}
