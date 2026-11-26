import { useState } from "react";

const PILIHAN = ["Laskar Pelangi", "Bumi Manusia", "Sapiens", "Clean Code"];
const MAKS = 3;

export default function DaftarPinjam() {
  const [dipilih, setDipilih] = useState([]);
  const penuh = dipilih.length >= MAKS;

  function pinjam(judul) {
    setDipilih((lama) => (lama.length >= MAKS || lama.includes(judul) ? lama : [...lama, judul]));
  }

  function batal(judul) {
    setDipilih((lama) => lama.filter((j) => j !== judul));
  }

  return (
    <div>
      <h2>Pilih buku</h2>
      {PILIHAN.map((judul) => (
        <button key={judul} onClick={() => pinjam(judul)} disabled={penuh || dipilih.includes(judul)}>
          Pinjam {judul}
        </button>
      ))}
      {penuh && <p role="status">Daftar penuh (maksimal 3 buku)</p>}
      <h2>Daftar pinjam</h2>
      {dipilih.length === 0 ? (
        <p>Belum ada buku dipilih</p>
      ) : (
        <ul aria-label="Daftar pinjam">
          {dipilih.map((judul) => (
            <li key={judul}>
              {judul} <button onClick={() => batal(judul)}>Batal {judul}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
