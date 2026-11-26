import { ErrorHttp } from "./error.mjs";

function tambahHari(tanggal, hari) {
  const d = new Date(`${tanggal}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + hari);
  return d.toISOString().slice(0, 10);
}

export function buatLayananPeminjaman({ repoAnggota, repoBuku, repoPeminjaman, hariIni }) {
  return {
    async pinjam(anggotaId, bukuId) {
      const anggota = await repoAnggota.cariId(anggotaId);
      if (!anggota) throw new ErrorHttp(404, "Anggota tidak ditemukan");

      const buku = await repoBuku.cariId(bukuId);
      if (!buku) throw new ErrorHttp(404, "Buku tidak ditemukan");

      if ((await repoAnggota.jumlahPinjamanAktif(anggotaId)) >= 3) {
        throw new ErrorHttp(409, "Batas pinjam tercapai");
      }
      if (buku.stok === 0) throw new ErrorHttp(409, "Stok habis");

      const tanggalPinjam = hariIni();
      await repoBuku.kurangiStok(bukuId);
      return repoPeminjaman.tambah({
        anggotaId,
        bukuId,
        tanggalPinjam,
        jatuhTempo: tambahHari(tanggalPinjam, 7),
      });
    },
  };
}
