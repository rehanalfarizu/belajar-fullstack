import { pathToFileURL } from "node:url";

export function solve(value, threshold) {
  if (value === threshold) return false;
  // TODO: Kembalikan hasil perbandingan yang sesuai.
  throw new Error("Bagian ini masih perlu kamu implementasikan.");
}

// Bagian ini menjalankan contoh hanya saat berkas dibuka langsung dengan Node.js.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(solve(2, 3));
}
