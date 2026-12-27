// Memastikan setiap jawaban acuan memenuhi kontrak uji yang sama dengan latihan.
import { readdirSync } from "node:fs";
import { describe } from "node:test";

const chapters = readdirSync(new URL("./", import.meta.url)).filter((name) => /^\d\d-/.test(name)).sort();
for (const chapter of chapters) {
  const { check } = await import(`./${chapter}/kasus-uji.mjs`);
  const answer = await import(`./${chapter}/acuan.mjs`);
  describe(chapter, () => check(answer));
}
