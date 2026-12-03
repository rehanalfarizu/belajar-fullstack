import { useEffect, useState } from "react";
import { ambilBuku } from "./api-palsu.js";

export default function KatalogApi() {
  const [buku, setBuku] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [error, setError] = useState(null);
  const [percobaan, setPercobaan] = useState(0);

  useEffect(() => {
    let aktif = true;                       // untuk mengabaikan hasil kalau komponen sudah hilang
    setMemuat(true);
    setError(null);
    ambilBuku({ gagal: percobaan === 0 })   // percobaan pertama sengaja gagal
      .then((data) => {
        if (aktif) setBuku(data);
      })
      .catch((e) => {
        if (aktif) setError(e.message);
      })
      .finally(() => {
        if (aktif) setMemuat(false);
      });
    return () => {
      aktif = false;                        // fungsi pembersih
    };
  }, [percobaan]);

  if (memuat) return <p role="status">Memuat katalog...</p>;
  if (error) {
    return (
      <div role="alert">
        <p>Gagal memuat: {error}</p>
        <button onClick={() => setPercobaan((n) => n + 1)}>Coba lagi</button>
      </div>
    );
  }
  if (buku.length === 0) return <p>Katalog masih kosong.</p>;
  return (
    <ul>
      {buku.slice(0, 3).map((b) => (
        <li key={b.id}>{b.judul}</li>
      ))}
    </ul>
  );
}
