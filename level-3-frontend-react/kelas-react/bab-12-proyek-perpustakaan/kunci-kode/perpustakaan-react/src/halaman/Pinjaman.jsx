import { useState } from "react";
import * as api from "../api.js";
import { useAuth } from "../auth.jsx";
import { useAmbil } from "../hooks.js";
import Keadaan from "../komponen/Keadaan.jsx";
import { formatRupiah } from "../format.js";

const LABEL = { dipinjam: "Dipinjam", terlambat: "Terlambat", selesai: "Selesai" };

export default function Pinjaman() {
  const { pengguna } = useAuth();
  const petugas = pengguna.peran === "petugas";
  const [status, setStatus] = useState("");
  const [pesan, setPesan] = useState(null);
  const { data, memuat, error, ulangi } = useAmbil(() => api.daftarPeminjaman(status), [status]);

  async function kembalikan(p) {
    try {
      const hasil = await api.kembalikan(p.id);
      setPesan({
        teks: `${p.buku.judul} dikembalikan.` + (hasil.denda > 0 ? ` Denda ${formatRupiah(hasil.denda)}.` : " Tanpa denda."),
      });
      ulangi();
    } catch (e) {
      setPesan({ error: e.message });
    }
  }

  return (
    <>
      <h1>{petugas ? "Semua peminjaman" : "Pinjaman saya"}</h1>
      <label htmlFor="status">Status</label>
      <select id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="">Semua</option>
        <option value="dipinjam">Dipinjam</option>
        <option value="terlambat">Terlambat</option>
        <option value="selesai">Selesai</option>
      </select>
      {pesan?.teks && <p role="status">{pesan.teks}</p>}
      {pesan?.error && <p role="alert">{pesan.error}</p>}
      <Keadaan memuat={memuat} error={error} ulangi={ulangi}>
        {data?.length === 0 && <p>Belum ada peminjaman.</p>}
        {data?.length > 0 && (
          <table>
            <thead>
              <tr>
                {petugas && <th>Anggota</th>}
                <th>Judul</th>
                <th>Jatuh tempo</th>
                <th>Status</th>
                {petugas && <th>Aksi</th>}
              </tr>
            </thead>
            <tbody>
              {data.map((p) => (
                <tr key={p.id}>
                  {petugas && <td>{p.anggota.nama}</td>}
                  <td>{p.buku.judul}</td>
                  <td>{p.jatuhTempo}</td>
                  <td>{LABEL[p.status]}</td>
                  {petugas && (
                    <td>
                      {p.status !== "selesai" && (
                        <button onClick={() => kembalikan(p)}>Kembalikan {p.buku.judul}</button>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Keadaan>
    </>
  );
}
