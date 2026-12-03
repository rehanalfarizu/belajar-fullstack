// Memuat versi kode yang diuji. Jangan diubah. Ujimu cukup: import { buatApp } from "./login.mjs";
const versi = process.env.VERSI ?? "asli";
export const { buatApp } = await import(`./versi/login-${versi}.mjs`);
