export function buatRepoPengguna(db) {
  return {
    async cariEmail(email) {
      const { rows: [p] } = await db.query(
        "SELECT id, nama, peran, hash_password FROM pengguna WHERE email = $1",
        [email],
      );
      return p ?? null;
    },
    async cariId(id) {
      const { rows: [p] } = await db.query(
        "SELECT id, nama, peran, anggota_id FROM pengguna WHERE id = $1",
        [id],
      );
      return p ? { id: p.id, nama: p.nama, peran: p.peran, anggotaId: p.anggota_id } : null;
    },
  };
}
