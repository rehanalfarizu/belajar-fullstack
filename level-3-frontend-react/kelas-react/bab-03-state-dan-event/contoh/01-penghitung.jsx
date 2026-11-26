import { useState } from "react";

export default function Penghitung() {
  const [jumlah, setJumlah] = useState(0);

  function tambah() {
    setJumlah(jumlah + 1);
  }

  return (
    <div>
      <p>Buku dipinjam hari ini: {jumlah}</p>
      <button onClick={tambah}>Tambah</button>
      <button onClick={() => setJumlah(0)}>Atur ulang</button>
    </div>
  );
}
