import pg from "pg";

// Kolom DATE dibaca sebagai teks "2026-11-24", bukan objek Date (supaya tidak tergeser zona waktu).
pg.types.setTypeParser(1082, (teks) => teks);

export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// Jalankan kerja(client) di dalam satu transaksi.
export async function transaksi(kerja) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const hasil = await kerja(client);
    await client.query("COMMIT");
    return hasil;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
