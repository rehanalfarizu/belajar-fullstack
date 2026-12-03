import { pathToFileURL } from "node:url";

export function solve(values) {
  let total = 0;
  for (let index = 0; index <= values.length; index++) total += values[index];
  return total;

}

// Bagian ini menjalankan contoh hanya saat berkas dibuka langsung dengan Node.js.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(solve([2,4]));
}
