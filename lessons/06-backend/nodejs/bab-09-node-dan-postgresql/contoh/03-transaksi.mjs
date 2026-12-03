import { pool } from "./db.mjs";

async function pinjam(anggotaId, bukuId) {
  const client = await pool.connect();          // satu koneksi khusus untuk transaksi ini
  try {
    await client.query("BEGIN");
    const kurangi = await client.query(
      "UPDATE buku SET stok = stok - 1 WHERE id = $1 AND stok > 0 RETURNING judul, stok",
      [bukuId],
    );
    if (kurangi.rowCount === 0) throw new Error("Stok habis");
    const { rows: [catatan] } = await client.query(
      `INSERT INTO peminjaman (anggota_id, buku_id, tanggal_pinjam, jatuh_tempo)
       VALUES ($1, $2, CURRENT_DATE, CURRENT_DATE + 7) RETURNING id`,
      [anggotaId, bukuId],
    );
    await client.query("COMMIT");
    return { peminjaman: catatan.id, ...kurangi.rows[0] };
  } catch (error) {
    await client.query("ROLLBACK");             // batalkan SEMUA perubahan di atas
    throw error;
  } finally {
    client.release();                           // kembalikan koneksi ke pool
  }
}

console.log(await pinjam(6, 4));                // Anak Semua Bangsa, stok 1
try {
  await pinjam(6, 4);                           // stok sudah 0
} catch (error) {
  console.log("Gagal:", error.message);
}
try {
  await pinjam(99, 1);                          // anggota tidak ada
} catch (error) {
  console.log("Gagal:", error.code, error.message);
}
const { rows } = await pool.query("SELECT stok FROM buku WHERE id = 1");
console.log("Stok Laskar Pelangi tetap:", rows[0].stok);

await pool.end();
