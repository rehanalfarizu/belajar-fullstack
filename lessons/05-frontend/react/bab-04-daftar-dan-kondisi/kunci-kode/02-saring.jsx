import { useState } from "react";
import { BUKU } from "./buku.js";

export default function SaringKatalog() {
  const [cari, setCari] = useState("");
  const [kategori, setKategori] = useState("");
  const [tersedia, setTersedia] = useState(false);

  const kata = cari.trim().toLowerCase();
  const cocok = BUKU.filter(
    (b) =>
      (b.judul.toLowerCase().includes(kata) || b.penulis.toLowerCase().includes(kata)) &&
      (!kategori || b.kategori === kategori) &&
      (!tersedia || b.stok > 0),
  );

  return (
    <div>
      <label htmlFor="cari">Cari</label>
      <input id="cari" type="search" value={cari} onChange={(e) => setCari(e.target.value)} />

      <label htmlFor="kategori">Kategori</label>
      <select id="kategori" value={kategori} onChange={(e) => setKategori(e.target.value)}>
        <option value="">Semua</option>
        <option value="fiksi">fiksi</option>
        <option value="nonfiksi">nonfiksi</option>
        <option value="teknologi">teknologi</option>
      </select>

      <label>
        <input type="checkbox" checked={tersedia} onChange={(e) => setTersedia(e.target.checked)} />
        Hanya yang tersedia
      </label>

      <p>
        Menampilkan {cocok.length} dari {BUKU.length} buku
      </p>
      {cocok.length === 0 ? (
        <p>Tidak ada buku yang cocok</p>
      ) : (
        <ul>
          {cocok.map((b) => (
            <li key={b.id}>{b.judul}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
