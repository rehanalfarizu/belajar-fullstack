import { pathToFileURL } from "node:url";

export function solve(values, threshold) {
  return values.filter((value) => value <= threshold).length;

}

// Bagian ini menjalankan contoh hanya saat berkas dibuka langsung dengan Node.js.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(solve([1,3,4], 3));
}
