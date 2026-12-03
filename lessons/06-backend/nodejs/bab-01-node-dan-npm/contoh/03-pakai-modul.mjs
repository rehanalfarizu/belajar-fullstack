import { hitungDenda } from "./denda.mjs";
import os from "node:os";

console.log(hitungDenda(4));
console.log("Sistem operasi:", os.platform() === "darwin" ? "macOS" : os.platform());
