import { hashPassword, cocokkanPassword } from "./password.mjs";

const a = await hashPassword("rahasia123");
const b = await hashPassword("rahasia123");
console.log(a.slice(0, 50) + "...");
console.log(b.slice(0, 50) + "...");
console.log("Sama?", a === b);

console.log("Password benar:", await cocokkanPassword("rahasia123", a));
console.log("Password salah:", await cocokkanPassword("rahasia124", a));
