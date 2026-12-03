import { formatRupiah, DENDA_PER_HARI } from "./format.mjs";

const hari = 4;
console.log("Denda:", formatRupiah(hari * DENDA_PER_HARI));
