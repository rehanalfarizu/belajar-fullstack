import { useEffect, useState } from "react";

export default function JudulTab() {
  const [jumlah, setJumlah] = useState(0);

  useEffect(() => {
    document.title = jumlah === 0 ? "Perpustakaan" : `(${jumlah}) Perpustakaan`;
  }, [jumlah]);   // jalankan ulang hanya kalau jumlah berubah

  return (
    <div>
      <p>Pesan baru: {jumlah}</p>
      <button onClick={() => setJumlah((n) => n + 1)}>Pesan masuk</button>
      <p>Lihat judul tab browser.</p>
    </div>
  );
}
