// Memuat versi kode yang diuji. Jangan diubah. Ujimu cukup: import Komponen from "./penghitung.jsx";
const versi = globalThis.process?.env?.VERSI ?? "asli";
const modul = await import(`./versi/penghitung-${versi}.jsx`);
export default modul.default;
