import { pathToFileURL } from "node:url";

export function solve(books, title) {
  const book = books.find((item) => item.title === title);
  return book?.stock || null;

}

// Bagian ini menjalankan contoh hanya saat berkas dibuka langsung dengan Node.js.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(solve([{"title":"A","stock":0}], "A"));
}
