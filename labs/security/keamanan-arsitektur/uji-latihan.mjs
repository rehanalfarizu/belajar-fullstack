// Dijalankan oleh lab.mjs. Memeriksa berkas kerja untuk satu bab.
import { pathToFileURL } from "node:url";

const { check } = await import(`./${process.env.LAB_CHAPTER}/kasus-uji.mjs`);
check(await import(pathToFileURL(process.env.LAB_FILE).href));
