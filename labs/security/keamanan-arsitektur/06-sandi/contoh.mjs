import { createHash, scryptSync } from "node:crypto";

const fast = (text) => createHash("sha256").update(text).digest("hex").slice(0, 12);
console.log("Tanpa salt, Nina:", fast("rahasia"));
console.log("Tanpa salt, Eka :", fast("rahasia"));

// Salt ditulis tetap hanya supaya hasil contoh ini sama di semua laptop.
const slow = (text, salt) => scryptSync(text, salt, 32).toString("hex").slice(0, 12);
console.log("Dengan salt, Nina:", slow("rahasia", "salt-nina"));
console.log("Dengan salt, Eka :", slow("rahasia", "salt-eka"));
