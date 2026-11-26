// Lapisan REPOSITORY: satu-satunya tempat yang tahu SQL dan nama kolom database.
export function buatRepoBuku(db) {
  const keObjek = (r) => ({ id: r.id, judul: r.judul, kategori: r.kategori, stok: r.stok });

  return {
    async cariSemua({ kategori } = {}) {
      const { rows } = kategori
        ? await db.query("SELECT * FROM buku WHERE kategori = $1 ORDER BY judul", [kategori])
        : await db.query("SELECT * FROM buku ORDER BY judul");
      return rows.map(keObjek);
    },
    async cariId(id) {
      const { rows: [r] } = await db.query("SELECT * FROM buku WHERE id = $1", [id]);
      return r ? keObjek(r) : null;
    },
  };
}
