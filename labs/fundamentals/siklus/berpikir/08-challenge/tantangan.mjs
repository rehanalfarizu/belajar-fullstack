import { pathToFileURL } from "node:url";

export function solve(requested, stock, reserve) {
  // TODO: Tulis implementasi sesuai kontrak di README.
  throw new Error("Bagian ini masih perlu kamu implementasikan.");
}

// Bagian ini menjalankan contoh hanya saat berkas dibuka langsung dengan Node.js.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(solve(9, 10, 3));
}
