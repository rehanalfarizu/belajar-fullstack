import { pool } from "./db.mjs";

// Bayangkan nilai ini datang dari form login atau query ?nim=...
const nim = "x' OR '1'='1";

// SALAH: nilai ditempel ke teks SQL
const bahaya = await pool.query(`SELECT nama, nim FROM anggota WHERE nim = '${nim}'`);
console.log("Ditempel:", bahaya.rowCount, "baris bocor");

// BENAR: nilai dikirim terpisah sebagai parameter
const aman = await pool.query("SELECT nama, nim FROM anggota WHERE nim = $1", [nim]);
console.log("Parameter:", aman.rowCount, "baris");

await pool.end();
