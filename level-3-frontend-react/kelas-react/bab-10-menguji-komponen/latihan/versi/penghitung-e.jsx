import { useState } from "react";

export default function Penghitung({ awal = 0, maks = 5 }) {
  const [n, setN] = useState(awal);
  return (
    <div>
      <p>Jumlah: {n}</p>
      <button onClick={() => setN((x) => x - 1)} disabled={n <= 0}>
        Kurang
      </button>
      <button onClick={() => setN((x) => x + 2)} disabled={n >= maks}>
        Tambah
      </button>
      <button onClick={() => setN(awal)}>Atur ulang</button>
    </div>
  );
}
