import pg from "pg";

// Kolom DATE dibaca sebagai teks "2026-11-24", bukan objek Date (supaya tidak tergeser zona waktu).
pg.types.setTypeParser(1082, (teks) => teks);

export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
