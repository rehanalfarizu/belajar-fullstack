// Mengisi ulang database latihan dari data/perpustakaan.sql tanpa perlu psql.
// Jalankan dari folder lessons/06-backend/nodejs:  npm run seed
import { readFile } from "node:fs/promises";
import pg from "pg";

const sql = await readFile(new URL("../data/perpustakaan.sql", import.meta.url), "utf8");
const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
await client.query("SET client_min_messages = warning");
await client.query(sql);
const { rows } = await client.query("SELECT (SELECT count(*) FROM buku) AS buku, (SELECT count(*) FROM anggota) AS anggota");
console.log(`Database siap: ${rows[0].buku} buku, ${rows[0].anggota} anggota.`);
await client.end();
