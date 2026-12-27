// Jam buatan: waktunya kita atur sendiri, jadi tidak perlu menunggu.
let time = 0;
const now = () => time;

const ticket = { owner: "Nina", expiresAt: now() + 1000 };
const isValid = () => now() < ticket.expiresAt;

console.log("Awal      :", isValid());
time = 999;
console.log("999 ms    :", isValid());
time = 1000;
console.log("1000 ms   :", isValid());
