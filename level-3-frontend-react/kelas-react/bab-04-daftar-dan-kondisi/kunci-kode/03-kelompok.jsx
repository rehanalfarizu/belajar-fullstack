import { useState } from "react";
import { BUKU } from "./buku.js";

const PEMBANDING = {
  judul: (a, b) => a.judul.localeCompare(b.judul),
  tahun: (a, b) => b.tahun - a.tahun || a.judul.localeCompare(b.judul),
};

function keterangan(stok) {
  if (stok === 0) return " (habis)";
  if (stok === 1) return " (sisa 1)";
  return "";
}

export default function Kelompok() {
  const [urut, setUrut] = useState("judul");

  const perKategori = Object.groupBy(BUKU, (b) => b.kategori);
  const kategori = Object.keys(perKategori).toSorted();

  return (
    <div>
      <label htmlFor="urut">Urutkan</label>
      <select id="urut" value={urut} onChange={(e) => setUrut(e.target.value)}>
        <option value="judul">Judul A–Z</option>
        <option value="tahun">Terbaru</option>
      </select>
      {kategori.map((k) => (
        <section key={k}>
          <h2>
            {k} ({perKategori[k].length})
          </h2>
          <ul>
            {perKategori[k].toSorted(PEMBANDING[urut]).map((b) => (
              <li key={b.id}>
                {b.judul}
                {keterangan(b.stok)}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
