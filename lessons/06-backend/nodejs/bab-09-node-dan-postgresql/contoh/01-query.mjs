import { pool } from "./db.mjs";

const { rows } = await pool.query(
  "SELECT id, judul, stok FROM buku WHERE kategori = $1 AND stok >= $2 ORDER BY id",
  ["nonfiksi", 3],
);
console.log(rows);

const { rows: [satu], rowCount } = await pool.query("SELECT judul FROM buku WHERE id = $1", [99]);
console.log(satu, rowCount);

await pool.end();
