import { useEffect, useState } from "react";

export default function DaftarBuku({ ambil }) {
  const [keadaan, setKeadaan] = useState({ memuat: true, error: null, buku: [] });
  const [ulang, setUlang] = useState(0);

  useEffect(() => {
    let aktif = true;
    setKeadaan({ memuat: true, error: null, buku: [] });
    ambil().then(
      (buku) => aktif && setKeadaan({ memuat: false, error: null, buku }),
      (e) => aktif && setKeadaan({ memuat: false, error: e.message, buku: [] }),
    );
    return () => {
      aktif = false;
    };
  }, [ambil, ulang]);

  const { memuat, error, buku } = keadaan;
  if (memuat) return <p role="status">Memuat...</p>;
  if (error)
    return (
      <div role="alert">
        <p>Gagal memuat data</p>
        <button onClick={() => setUlang((n) => n + 1)}>Coba lagi</button>
      </div>
    );
  if (buku.length === 0) return <p>Belum ada buku.</p>;
  return (
    <ul>
      {buku.map((b) => (
        <li key={b.id}>
          {b.judul}
          {b.stok === 0 && " (habis)"}
        </li>
      ))}
    </ul>
  );
}
