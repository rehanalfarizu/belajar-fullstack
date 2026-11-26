import { MemoryRouter, useSearchParams } from "react-router";
import { BUKU } from "./buku.js";

export function Katalog() {
  const [params, setParams] = useSearchParams();
  const cari = params.get("cari") ?? "";
  const kategori = params.get("kategori") ?? "";

  function ubah(nama, nilai) {
    setParams((lama) => {
      const baru = new URLSearchParams(lama);
      if (nilai) baru.set(nama, nilai);
      else baru.delete(nama);
      return baru;
    });
  }

  const kata = cari.trim().toLowerCase();
  const cocok = BUKU.filter(
    (b) =>
      (b.judul.toLowerCase().includes(kata) || b.penulis.toLowerCase().includes(kata)) &&
      (!kategori || b.kategori === kategori),
  );

  return (
    <div>
      <label htmlFor="cari">Cari</label>
      <input id="cari" type="search" value={cari} onChange={(e) => ubah("cari", e.target.value)} />
      <label htmlFor="kategori">Kategori</label>
      <select id="kategori" value={kategori} onChange={(e) => ubah("kategori", e.target.value)}>
        <option value="">Semua</option>
        <option value="fiksi">fiksi</option>
        <option value="nonfiksi">nonfiksi</option>
        <option value="teknologi">teknologi</option>
      </select>
      {(cari || kategori) && <button onClick={() => setParams({})}>Hapus filter</button>}
      <p>{cocok.length} buku</p>
      <ul>
        {cocok.map((b) => (
          <li key={b.id}>{b.judul}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Aplikasi() {
  return (
    <MemoryRouter initialEntries={["/buku"]}>
      <Katalog />
    </MemoryRouter>
  );
}
