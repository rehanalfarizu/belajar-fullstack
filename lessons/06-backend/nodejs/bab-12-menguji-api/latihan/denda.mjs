// Memuat versi kode yang diuji. Jangan diubah. Ujimu cukup: import { hitungDenda } from "./denda.mjs";
const versi = process.env.VERSI ?? "asli";
export const { hitungDenda } = await import(`./versi/denda-${versi}.mjs`);
