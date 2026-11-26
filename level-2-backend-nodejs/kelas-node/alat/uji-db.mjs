// Alat bantu uji database: mengisi ulang data latihan sebelum setiap file uji.
import { readFile } from "node:fs/promises";
import pg from "pg";

// Kolom DATE dibaca sebagai teks "2026-11-24", bukan objek Date (supaya tidak tergeser zona waktu).
pg.types.setTypeParser(1082, (teks) => teks);

export async function siapkanDatabase() {
  const sql = await readFile(new URL("../data/perpustakaan.sql", import.meta.url), "utf8");
  const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  await client.query("SET client_min_messages = warning");
  await client.query(sql);
  await client.end();
}

export async function jalankanSql(teks) {
  const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    const hasil = await client.query(teks);
    return Array.isArray(hasil) ? hasil.at(-1).rows : hasil.rows;
  } finally {
    await client.end();
  }
}

// Memecah file .sql latihan berdasarkan penanda "-- [1]", "-- [2]", dan seterusnya.
export async function bacaJawabanSql(url) {
  const teks = await readFile(url, "utf8");
  const bagian = {};
  let nomor = null;
  for (const baris of teks.split("\n")) {
    const m = baris.match(/^--\s*\[(\d+)\]/);
    if (m) {
      nomor = Number(m[1]);
      bagian[nomor] = "";
    } else if (nomor !== null && !baris.trim().startsWith("--")) {
      bagian[nomor] += baris + "\n";
    }
  }
  return bagian;
}
