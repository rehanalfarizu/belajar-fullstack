// Memuat versi kode yang diuji. Jangan diubah. Ujimu cukup: import Komponen from "./daftar-buku.jsx";
const versi = globalThis.process?.env?.VERSI ?? "asli";
const modul = await import(`./versi/daftar-buku-${versi}.jsx`);
export default modul.default;
