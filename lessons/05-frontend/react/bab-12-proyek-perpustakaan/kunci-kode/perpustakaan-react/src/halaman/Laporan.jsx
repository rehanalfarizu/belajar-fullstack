import * as api from "../api.js";
import { useAmbil } from "../hooks.js";
import Keadaan from "../komponen/Keadaan.jsx";

export default function Laporan() {
  const { data, memuat, error, ulangi } = useAmbil(() => api.ringkasan(), []);
  return (
    <>
      <h1>Laporan</h1>
      <Keadaan memuat={memuat} error={error} ulangi={ulangi}>
        {data && (
          <dl>
            <dt>Judul buku</dt>
            <dd>{data.judul}</dd>
            <dt>Stok tersedia</dt>
            <dd>{data.stok}</dd>
            <dt>Sedang dipinjam</dt>
            <dd>{data.dipinjam}</dd>
            <dt>Terlambat</dt>
            <dd>{data.terlambat}</dd>
            <dt>Anggota</dt>
            <dd>{data.anggota}</dd>
          </dl>
        )}
      </Keadaan>
    </>
  );
}
