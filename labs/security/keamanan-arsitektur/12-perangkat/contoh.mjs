import { createHmac } from "node:crypto";

const sign = (secret, text) => createHmac("sha256", secret).update(text).digest("hex").slice(0, 16);

console.log("Pesan asli  :", sign("kunci-latihan", "suhu=25"));
console.log("Isi diubah  :", sign("kunci-latihan", "suhu=99"));
console.log("Kunci salah :", sign("kunci-tebakan", "suhu=25"));
