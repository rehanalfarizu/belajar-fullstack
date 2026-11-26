import { transaksi } from "../bersama/db.mjs";
import { ErrorHttp } from "../bersama/error.mjs";
import { buatRepoAnggota } from "../anggota/anggota.repository.mjs";
import { buatRepoPeminjaman } from "./peminjaman.repository.mjs";

export const ATURAN = { batasPinjam: 3, lamaHari: 7, dendaPerHari: 1000, dendaMaks: 20000 };

export function hitungDenda(terlambatHari) {
  return Math.min(Math.max(terlambatHari, 0) * ATURAN.dendaPerHari, ATURAN.dendaMaks);
}

export function buatLayananPeminjaman({ pool }) {
  return {
    daftar(pengguna, status) {
      const anggotaId = pengguna.peran === "petugas" ? undefined : (pengguna.anggotaId ?? 0);
      return buatRepoPeminjaman(pool).daftar({ anggotaId, status });
    },

    async detail(pengguna, id) {
      const p = await buatRepoPeminjaman(pool).cariId(id);
      const boleh = p && (pengguna.peran === "petugas" || p.anggota.id === pengguna.anggotaId);
      if (!boleh) throw new ErrorHttp(404, "Peminjaman tidak ditemukan");
      return p;
    },

    pinjam(pengguna, { anggotaId, bukuId }) {
      if (pengguna.peran !== "petugas") {
        if (!pengguna.anggotaId) throw new ErrorHttp(403, "Akun ini tidak terhubung ke anggota");
        anggotaId = pengguna.anggotaId;          // anggota hanya boleh meminjam untuk dirinya sendiri
      }
      if (!anggotaId) throw new ErrorHttp(400, "anggotaId wajib diisi");

      return transaksi(async (db) => {
        const repoAnggota = buatRepoAnggota(db);
        if (!(await repoAnggota.cariIdUntukDiubah(anggotaId))) throw new ErrorHttp(404, "Anggota tidak ditemukan");

        const { rowCount: adaBuku } = await db.query("SELECT 1 FROM buku WHERE id = $1", [bukuId]);
        if (!adaBuku) throw new ErrorHttp(404, "Buku tidak ditemukan");

        if ((await repoAnggota.jumlahPinjamanAktif(anggotaId)) >= ATURAN.batasPinjam) {
          throw new ErrorHttp(409, "Batas pinjam tercapai");
        }
        const { rowCount } = await db.query("UPDATE buku SET stok = stok - 1 WHERE id = $1 AND stok > 0", [bukuId]);
        if (rowCount === 0) throw new ErrorHttp(409, "Stok habis");

        return buatRepoPeminjaman(db).tambah({ anggotaId, bukuId, lamaHari: ATURAN.lamaHari });
      });
    },

    kembali(id) {
      return transaksi(async (db) => {
        const repo = buatRepoPeminjaman(db);
        const p = await repo.cariIdUntukDiubah(id);
        if (!p) throw new ErrorHttp(404, "Peminjaman tidak ditemukan");
        if (p.tanggalKembali !== null) throw new ErrorHttp(409, "Sudah dikembalikan");
        const hasil = await repo.tandaiKembali(id);
        await db.query("UPDATE buku SET stok = stok + 1 WHERE id = $1", [p.bukuId]);
        return { ...hasil, denda: hitungDenda(hasil.terlambatHari) };
      });
    },
  };
}
