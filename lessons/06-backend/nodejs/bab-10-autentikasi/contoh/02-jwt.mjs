import jwt from "jsonwebtoken";

const RAHASIA = "rahasia-contoh-yang-panjang-sekali";

const token = jwt.sign({ sub: "2", peran: "anggota" }, RAHASIA, { algorithm: "HS256", expiresIn: "2h" });
console.log("Token:", token.slice(0, 40) + "...");
console.log("Bagian:", token.split(".").length);

// Isi token BISA dibaca siapa saja, tanpa rahasia
const isi = JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString());
console.log("Isi:", { sub: isi.sub, peran: isi.peran });

// Tapi TIDAK bisa diubah tanpa ketahuan
console.log("Asli:", jwt.verify(token, RAHASIA, { algorithms: ["HS256"] }).peran);
const [kepala, , tanda] = token.split(".");
const isiPalsu = Buffer.from(JSON.stringify({ ...isi, peran: "petugas" })).toString("base64url");
try {
  jwt.verify(`${kepala}.${isiPalsu}.${tanda}`, RAHASIA, { algorithms: ["HS256"] });
} catch (error) {
  console.log("Dipalsukan:", error.name, "-", error.message);
}

const kedaluwarsa = jwt.sign({ sub: "2" }, RAHASIA, { algorithm: "HS256", expiresIn: -10 });
try {
  jwt.verify(kedaluwarsa, RAHASIA, { algorithms: ["HS256"] });
} catch (error) {
  console.log("Kedaluwarsa:", error.name);
}
