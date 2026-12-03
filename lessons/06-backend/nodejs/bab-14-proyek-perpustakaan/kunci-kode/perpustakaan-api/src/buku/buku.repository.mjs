const KOLOM = "id, judul, penulis, kategori, tahun, stok";
const BOLEH_DIUBAH = ["judul", "penulis", "kategori", "tahun", "stok"];

export function buatRepoBuku(db) {
  return {
    async cari({ cari, kategori, tersedia, halaman, per }) {
      // Syarat disusun dari potongan tetap; nilai dari pengguna selalu lewat $n.
      const syarat = [];
      const nilai = [];
      if (cari) {
        nilai.push(`%${cari}%`);
        syarat.push(`(judul ILIKE $${nilai.length} OR penulis ILIKE $${nilai.length})`);
      }
      if (kategori) {
        nilai.push(kategori);
        syarat.push(`kategori = $${nilai.length}`);
      }
      if (tersedia === true) syarat.push("stok > 0");
      if (tersedia === false) syarat.push("stok = 0");
      const where = syarat.length ? `WHERE ${syarat.join(" AND ")}` : "";

      const { rows: [{ total }] } = await db.query(`SELECT count(*)::int AS total FROM buku ${where}`, nilai);
      const { rows } = await db.query(
        `SELECT ${KOLOM} FROM buku ${where} ORDER BY judul, id LIMIT $${nilai.length + 1} OFFSET $${nilai.length + 2}`,
        [...nilai, per, (halaman - 1) * per],
      );
      return { data: rows, total };
    },

    async cariId(id) {
      const { rows: [b] } = await db.query(`SELECT ${KOLOM} FROM buku WHERE id = $1`, [id]);
      return b ?? null;
    },

    async tambah({ judul, penulis, kategori, tahun = null, stok }) {
      const { rows: [b] } = await db.query(
        `INSERT INTO buku (judul, penulis, kategori, tahun, stok) VALUES ($1, $2, $3, $4, $5) RETURNING ${KOLOM}`,
        [judul, penulis, kategori, tahun, stok],
      );
      return b;
    },

    async ubah(id, data) {
      const kolom = BOLEH_DIUBAH.filter((k) => data[k] !== undefined);
      const set = kolom.map((k, i) => `${k} = $${i + 2}`).join(", ");
      const { rows: [b] } = await db.query(
        `UPDATE buku SET ${set} WHERE id = $1 RETURNING ${KOLOM}`,
        [id, ...kolom.map((k) => data[k])],
      );
      return b ?? null;
    },

    async hapus(id) {
      const { rowCount } = await db.query("DELETE FROM buku WHERE id = $1", [id]);
      return rowCount > 0;
    },
  };
}
