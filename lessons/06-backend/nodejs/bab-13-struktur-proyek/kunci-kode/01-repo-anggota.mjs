export function buatRepoAnggota(db) {
  const keObjek = (r) => ({ id: r.id, nama: r.nama, nim: r.nim, prodi: r.prodi });

  return {
    async semua() {
      const { rows } = await db.query("SELECT id, nama, nim, prodi FROM anggota ORDER BY id");
      return rows.map(keObjek);
    },
    async cariId(id) {
      const { rows: [r] } = await db.query("SELECT id, nama, nim, prodi FROM anggota WHERE id = $1", [id]);
      return r ? keObjek(r) : null;
    },
    async jumlahPinjamanAktif(anggotaId) {
      const { rows: [r] } = await db.query(
        "SELECT count(*)::int AS n FROM peminjaman WHERE anggota_id = $1 AND tanggal_kembali IS NULL",
        [anggotaId],
      );
      return r.n;
    },
    async tambah({ nama, nim, prodi }) {
      const { rows: [r] } = await db.query(
        "INSERT INTO anggota (nama, nim, prodi) VALUES ($1, $2, $3) RETURNING id, nama, nim, prodi",
        [nama, nim, prodi],
      );
      return keObjek(r);
    },
  };
}
