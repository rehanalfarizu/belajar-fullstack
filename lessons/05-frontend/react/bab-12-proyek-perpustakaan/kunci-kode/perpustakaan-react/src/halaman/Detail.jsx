import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import * as api from "../api.js";
import { useAuth } from "../auth.jsx";
import { useAmbil } from "../hooks.js";
import Lencana from "../komponen/Lencana.jsx";
import Keadaan from "../komponen/Keadaan.jsx";

export default function Detail() {
  const { id } = useParams();
  const { pengguna } = useAuth();
  const [hasil, setHasil] = useState(null);   // { pesan } atau { error }
  const [mengirim, setMengirim] = useState(false);

  const { data: buku, memuat, error, ulangi } = useAmbil(
    () =>
      api.detailBuku(id).catch((e) => {
        if (e.status === 404 || e.status === 400) return null;
        throw e;
      }),
    [id],
  );

  useEffect(() => {
    if (buku) document.title = `${buku.judul} · Perpustakaan`;
  }, [buku]);

  async function klikPinjam() {
    setMengirim(true);
    try {
      const p = await api.pinjam({ bukuId: buku.id });
      setHasil({ pesan: `Berhasil dipinjam. Jatuh tempo ${p.jatuhTempo}.` });
      ulangi();
    } catch (e) {
      setHasil({ error: e.message });
    } finally {
      setMengirim(false);
    }
  }

  return (
    <>
      {hasil?.pesan && <p role="status">{hasil.pesan}</p>}
      {hasil?.error && <p role="alert">{hasil.error}</p>}
      <Keadaan memuat={memuat} error={error} ulangi={ulangi}>
        {!buku ? (
          <>
            <h1>Buku tidak ditemukan</h1>
            <Link to="/">← Katalog</Link>
          </>
        ) : (
          <article>
            <h1>{buku.judul}</h1>
            <p>
              {buku.penulis} · {buku.tahun ?? "tahun tidak diketahui"} · {buku.kategori}
            </p>
            <Lencana stok={buku.stok} />
            {!pengguna && (
              <p>
                <Link to="/masuk">Masuk untuk meminjam</Link>
              </p>
            )}
            {pengguna?.peran === "anggota" && (
              <p>
                <button onClick={klikPinjam} disabled={mengirim || buku.stok === 0}>
                  Pinjam buku ini
                </button>
              </p>
            )}
            <p>
              <Link to="/">← Katalog</Link>
            </p>
          </article>
        )}
      </Keadaan>
    </>
  );
}
