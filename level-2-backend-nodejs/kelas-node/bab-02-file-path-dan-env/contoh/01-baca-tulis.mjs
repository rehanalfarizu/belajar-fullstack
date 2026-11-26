import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const lokasi = path.join(import.meta.dirname, "buku.json");
console.log(path.basename(lokasi), path.extname(lokasi));

const teks = await readFile(lokasi, "utf8");
const buku = JSON.parse(teks);
const tersedia = buku.filter((b) => b.stok > 0).map((b) => b.judul);
console.log("Tersedia:", tersedia);

const laporan = path.join(import.meta.dirname, "laporan.txt");
await writeFile(laporan, `Tersedia ${tersedia.length} dari ${buku.length} judul\n`);
console.log(await readFile(laporan, "utf8"));
