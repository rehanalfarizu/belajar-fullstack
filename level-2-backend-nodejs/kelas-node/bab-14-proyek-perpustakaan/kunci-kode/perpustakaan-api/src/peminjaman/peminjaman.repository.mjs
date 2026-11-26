const PILIH = `
  SELECT p.id, p.anggota_id, a.nama AS anggota_nama, p.buku_id, b.judul AS buku_judul,
         p.tanggal_pinjam, p.jatuh_tempo, p.tanggal_kembali,
         CASE
           WHEN p.tanggal_kembali IS NOT NULL THEN 'selesai'
           WHEN p.jatuh_tempo < CURRENT_DATE THEN 'terlambat'
           ELSE 'dipinjam'
         END AS status
  FROM peminjaman p
  JOIN anggota a ON a.id = p.anggota_id
  JOIN buku b ON b.id = p.buku_id`;

const keObjek = (r) => ({
  id: r.id,
  anggota: { id: r.anggota_id, nama: r.anggota_nama },
  buku: { id: r.buku_id, judul: r.buku_judul },
  tanggalPinjam: r.tanggal_pinjam,
  jatuhTempo: r.jatuh_tempo,
  tanggalKembali: r.tanggal_kembali,
  status: r.status,
});

export function buatRepoPeminjaman(db) {
  return {
    async daftar({ anggotaId, status }) {
      const syarat = [];
      const nilai = [];
      if (anggotaId !== undefined) {
        nilai.push(anggotaId);
        syarat.push(`p.anggota_id = $${nilai.length}`);
      }
      const where = syarat.length ? `WHERE ${syarat.join(" AND ")}` : "";
      const { rows } = await db.query(`SELECT * FROM (${PILIH} ${where}) x ORDER BY id`, nilai);
      return rows.map(keObjek).filter((p) => !status || p.status === status);
    },

    async cariId(id) {
      const { rows: [r] } = await db.query(`${PILIH} WHERE p.id = $1`, [id]);
      return r ? keObjek(r) : null;
    },

    async cariIdUntukDiubah(id) {
      const { rows: [r] } = await db.query(
        "SELECT id, buku_id, tanggal_kembali FROM peminjaman WHERE id = $1 FOR UPDATE",
        [id],
      );
      return r ? { id: r.id, bukuId: r.buku_id, tanggalKembali: r.tanggal_kembali } : null;
    },

    async tambah({ anggotaId, bukuId, lamaHari }) {
      const { rows: [r] } = await db.query(
        `INSERT INTO peminjaman (anggota_id, buku_id, tanggal_pinjam, jatuh_tempo)
         VALUES ($1, $2, CURRENT_DATE, CURRENT_DATE + $3::int)
         RETURNING id, anggota_id, buku_id, tanggal_pinjam, jatuh_tempo`,
        [anggotaId, bukuId, lamaHari],
      );
      return {
        id: r.id,
        anggotaId: r.anggota_id,
        bukuId: r.buku_id,
        tanggalPinjam: r.tanggal_pinjam,
        jatuhTempo: r.jatuh_tempo,
      };
    },

    async tandaiKembali(id) {
      const { rows: [r] } = await db.query(
        `UPDATE peminjaman SET tanggal_kembali = CURRENT_DATE WHERE id = $1
         RETURNING id, tanggal_kembali, GREATEST(CURRENT_DATE - jatuh_tempo, 0) AS terlambat`,
        [id],
      );
      return { id: r.id, tanggalKembali: r.tanggal_kembali, terlambatHari: r.terlambat };
    },
  };
}
