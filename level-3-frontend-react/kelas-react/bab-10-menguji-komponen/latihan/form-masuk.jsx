// Memuat versi kode yang diuji. Jangan diubah. Ujimu cukup: import Komponen from "./form-masuk.jsx";
const versi = globalThis.process?.env?.VERSI ?? "asli";
const modul = await import(`./versi/form-masuk-${versi}.jsx`);
export default modul.default;
