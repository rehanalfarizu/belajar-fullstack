import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import * as api from "../api.js";
import { useAmbil } from "../hooks.js";
import Lencana from "../komponen/Lencana.jsx";
import Keadaan from "../komponen/Keadaan.jsx";

export default function Katalog() {
  const [params, setParams] = useSearchParams();
  const cari = params.get("cari") ?? "";
  const kategori = params.get("kategori") ?? "";
  const halaman = Number(params.get("halaman") ?? 1);
  const [ketikan, setKetikan] = useState(cari);

  const { data, memuat, error, ulangi } = useAmbil(
    () => api.daftarBuku({ cari, kategori, halaman, per: 10 }),
    [cari, kategori, halaman],
  );

  function ubah(baru) {
    const p = { cari, kategori, halaman: 1, ...baru };
    setParams(Object.fromEntries(Object.entries(p).filter(([k, v]) => v && !(k === "halaman" && v === 1))));
  }

  const totalHalaman = data ? Math.max(1, Math.ceil(data.total / data.per)) : 1;

  return (
    <>
      <h1>Katalog</h1>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          ubah({ cari: ketikan.trim() });
        }}
      >
        <label htmlFor="cari">Cari judul atau penulis</label>
        <input id="cari" type="search" value={ketikan} onChange={(e) => setKetikan(e.target.value)} />
        <button type="submit">Cari</button>
        <label htmlFor="kategori">Kategori</label>
        <select id="kategori" value={kategori} onChange={(e) => ubah({ kategori: e.target.value })}>
          <option value="">Semua</option>
          <option value="fiksi">fiksi</option>
          <option value="nonfiksi">nonfiksi</option>
          <option value="teknologi">teknologi</option>
        </select>
      </form>

      <Keadaan memuat={memuat} error={error} ulangi={ulangi} pesanMemuat="Memuat katalog...">
        {data && data.data.length === 0 && <p>Tidak ada buku yang cocok.</p>}
        {data && data.data.length > 0 && (
          <>
            <table>
              <caption>{data.total} buku</caption>
              <thead>
                <tr>
                  <th>Judul</th>
                  <th>Penulis</th>
                  <th>Stok</th>
                </tr>
              </thead>
              <tbody>
                {data.data.map((b) => (
                  <tr key={b.id}>
                    <td>
                      <Link to={`/buku/${b.id}`}>{b.judul}</Link>
                    </td>
                    <td>{b.penulis}</td>
                    <td>
                      <Lencana stok={b.stok} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <nav aria-label="Halaman">
              <button disabled={halaman <= 1} onClick={() => ubah({ halaman: halaman - 1 })}>
                Sebelumnya
              </button>{" "}
              Halaman {halaman} dari {totalHalaman}{" "}
              <button disabled={halaman >= totalHalaman} onClick={() => ubah({ halaman: halaman + 1 })}>
                Berikutnya
              </button>
            </nav>
          </>
        )}
      </Keadaan>
    </>
  );
}
