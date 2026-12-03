export function buatRepoAnggota(db) {
  return {
    async semua() {
      const { rows } = await db.query(`
        SELECT a.id, a.nama, a.nim, a.prodi,
               count(p.id) FILTER (WHERE p.tanggal_kembali IS NULL)::int AS "pinjamanAktif"
        FROM anggota a
        LEFT JOIN peminjaman p ON p.anggota_id = a.id
        GROUP BY a.id
        ORDER BY a.id`);
      return rows;
    },

    async cariIdUntukDiubah(id) {
      // FOR UPDATE: kunci baris sampai transaksi selesai (lihat bab 9 Level 3)
      const { rows: [a] } = await db.query("SELECT id, nama FROM anggota WHERE id = $1 FOR UPDATE", [id]);
      return a ?? null;
    },

    async jumlahPinjamanAktif(id) {
      const { rows: [r] } = await db.query(
        "SELECT count(*)::int AS n FROM peminjaman WHERE anggota_id = $1 AND tanggal_kembali IS NULL",
        [id],
      );
      return r.n;
    },

    async tambah({ nama, nim, prodi }) {
      const { rows: [a] } = await db.query(
        "INSERT INTO anggota (nama, nim, prodi) VALUES ($1, $2, $3) RETURNING id, nama, nim, prodi",
        [nama, nim, prodi],
      );
      return a;
    },
  };
}
