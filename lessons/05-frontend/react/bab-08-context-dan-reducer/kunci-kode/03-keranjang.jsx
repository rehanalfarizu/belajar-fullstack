import { createContext, useContext, useReducer } from "react";
import { AWAL, keranjangReducer } from "./01-reducer.js";
import { BUKU } from "./buku.js";

const KeranjangContext = createContext(null);

export function PenyediaKeranjang({ children }) {
  const [state, dispatch] = useReducer(keranjangReducer, AWAL);
  const isi = {
    ...state,
    tambah: (buku) => dispatch({ type: "tambah", buku }),
    hapus: (id) => dispatch({ type: "hapus", id }),
    kosongkan: () => dispatch({ type: "kosongkan" }),
  };
  return <KeranjangContext value={isi}>{children}</KeranjangContext>;
}

export function useKeranjang() {
  const isi = useContext(KeranjangContext);
  if (!isi) throw new Error("useKeranjang harus dipakai di dalam PenyediaKeranjang");
  return isi;
}

export function TombolPinjam({ buku }) {
  const { buku: daftar, tambah } = useKeranjang();
  const ada = daftar.some((b) => b.id === buku.id);
  return (
    <button aria-label={`Pinjam ${buku.judul}`} disabled={ada} onClick={() => tambah(buku)}>
      {ada ? "Sudah di daftar" : "Pinjam"}
    </button>
  );
}

export function JumlahKeranjang() {
  const { buku } = useKeranjang();
  return <p>Daftar pinjam ({buku.length})</p>;
}

export function DaftarKeranjang() {
  const { buku, pesan, hapus, kosongkan } = useKeranjang();
  return (
    <div>
      {pesan && <p role="status">{pesan}</p>}
      <ul>
        {buku.map((b) => (
          <li key={b.id}>
            {b.judul} <button onClick={() => hapus(b.id)}>Hapus {b.judul}</button>
          </li>
        ))}
      </ul>
      {buku.length > 0 && <button onClick={kosongkan}>Kosongkan</button>}
    </div>
  );
}

export default function Contoh() {
  return (
    <PenyediaKeranjang>
      <JumlahKeranjang />
      <ul>
        {BUKU.slice(0, 5).map((b) => (
          <li key={b.id}>
            {b.judul} <TombolPinjam buku={b} />
          </li>
        ))}
      </ul>
      <DaftarKeranjang />
    </PenyediaKeranjang>
  );
}
