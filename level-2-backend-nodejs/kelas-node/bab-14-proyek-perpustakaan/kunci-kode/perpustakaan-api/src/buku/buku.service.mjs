import { ErrorHttp } from "../bersama/error.mjs";

export function buatLayananBuku({ repoBuku }) {
  return {
    async daftar(query) {
      const { data, total } = await repoBuku.cari(query);
      return { data, halaman: query.halaman, per: query.per, total };
    },

    async detail(id) {
      const buku = await repoBuku.cariId(id);
      if (!buku) throw new ErrorHttp(404, "Buku tidak ditemukan");
      return buku;
    },

    tambah(data) {
      return repoBuku.tambah(data);
    },

    async ubah(id, data) {
      const buku = await repoBuku.ubah(id, data);
      if (!buku) throw new ErrorHttp(404, "Buku tidak ditemukan");
      return buku;
    },

    async hapus(id) {
      try {
        if (!(await repoBuku.hapus(id))) throw new ErrorHttp(404, "Buku tidak ditemukan");
      } catch (error) {
        if (error.code === "23503") throw new ErrorHttp(409, "Buku masih punya riwayat peminjaman");
        throw error;
      }
    },
  };
}
