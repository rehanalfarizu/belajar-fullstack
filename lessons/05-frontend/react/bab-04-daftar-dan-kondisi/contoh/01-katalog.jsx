import { useState } from "react";
import { BUKU } from "./buku.js";

export default function Katalog() {
  const [cari, setCari] = useState("");
  const kata = cari.trim().toLowerCase();
  const cocok = BUKU.filter((b) => b.judul.toLowerCase().includes(kata));   // dihitung, bukan state

  return (
    <div>
      <label htmlFor="cari">Cari judul</label>
      <input id="cari" value={cari} onChange={(e) => setCari(e.target.value)} />
      <p>
        {cocok.length} dari {BUKU.length} buku
      </p>
      {cocok.length === 0 ? (
        <p>Tidak ada buku yang cocok.</p>
      ) : (
        <ul>
          {cocok.map((b) => (
            <li key={b.id}>
              {b.judul} {b.stok === 0 && <strong>(habis)</strong>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
