// Lapisan SERVICE: aturan bisnis. Tidak tahu HTTP, tidak tahu SQL.
import { ErrorHttp } from "../bersama/error.mjs";

export function buatLayananBuku({ repoBuku }) {
  return {
    daftar(kategori) {
      return repoBuku.cariSemua({ kategori });
    },
    async detail(id) {
      const buku = await repoBuku.cariId(id);
      if (!buku) throw new ErrorHttp(404, "Buku tidak ditemukan");
      return { ...buku, tersedia: buku.stok > 0 };
    },
  };
}
