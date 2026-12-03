import { pathToFileURL } from "node:url";

export function solve(price, extra = 0) {
  const base = price;
  // TODO: Kembalikan base dan extra sebagai satu nilai total.
  throw new Error("Bagian ini masih perlu kamu implementasikan.");
}

// Bagian ini menjalankan contoh hanya saat berkas dibuka langsung dengan Node.js.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(solve(5));
}
