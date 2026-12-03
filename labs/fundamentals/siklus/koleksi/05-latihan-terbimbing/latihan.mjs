import { pathToFileURL } from "node:url";

export function solve(books) {
  const titles = [];
  for (const book of books) {
    // TODO: Masukkan properti judul.
  }
  return titles;
  throw new Error("Bagian ini masih perlu kamu implementasikan.");
}

// Bagian ini menjalankan contoh hanya saat berkas dibuka langsung dengan Node.js.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(solve([{"title":"Laut","stock":0},{"title":"Bumi","stock":2}]));
}
