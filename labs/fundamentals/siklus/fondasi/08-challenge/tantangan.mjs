import { pathToFileURL } from "node:url";

export function solve(orders, maxUnits) {
  // TODO: Tulis implementasi sesuai kontrak di README.
  throw new Error("Bagian ini masih perlu kamu implementasikan.");
}

// Bagian ini menjalankan contoh hanya saat berkas dibuka langsung dengan Node.js.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(solve([{"id":"A","units":0},{"id":"B","units":2},{"id":"C","units":3}], 2));
}
