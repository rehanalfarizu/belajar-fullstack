// Memuat versi kode yang diuji. Jangan diubah. Ujimu cukup: import { buatApp } from "./katalog.mjs";
const versi = process.env.VERSI ?? "asli";
export const { buatApp } = await import(`./versi/katalog-${versi}.mjs`);
