// Membuat token untuk mencoba API dari terminal: node buat-token.mjs 2 anggota
import jwt from "jsonwebtoken";

const [id, peran] = process.argv.slice(2);
console.log(jwt.sign({ sub: id, peran }, process.env.JWT_SECRET, { algorithm: "HS256", expiresIn: "1h" }));
