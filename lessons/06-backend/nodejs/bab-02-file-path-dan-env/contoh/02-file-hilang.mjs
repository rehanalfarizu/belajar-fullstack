import { readFile } from "node:fs/promises";

try {
  await readFile("tidak-ada.json", "utf8");
} catch (error) {
  console.log(error.code);
  console.log(error.code === "ENOENT" ? "File tidak ditemukan" : "Error lain");
}
