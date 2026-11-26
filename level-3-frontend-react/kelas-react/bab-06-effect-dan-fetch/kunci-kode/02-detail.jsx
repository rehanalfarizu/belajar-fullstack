import { useEffect, useState } from "react";

export default function DetailBuku({ id, ambil }) {
  const [keadaan, setKeadaan] = useState({ memuat: true, error: null, buku: null });
  const [percobaan, setPercobaan] = useState(0);

  useEffect(() => {
    let aktif = true;
    setKeadaan({ memuat: true, error: null, buku: null });
    ambil(id).then(
      (buku) => aktif && setKeadaan({ memuat: false, error: null, buku }),
      (e) => aktif && setKeadaan({ memuat: false, error: e.message, buku: null }),
    );
    return () => {
      aktif = false;
    };
  }, [id, ambil, percobaan]);

  const { memuat, error, buku } = keadaan;
  if (memuat) return <p role="status">Memuat...</p>;
  if (error) {
    return (
      <div role="alert">
        <p>Gagal memuat: {error}</p>
        <button onClick={() => setPercobaan((n) => n + 1)}>Coba lagi</button>
      </div>
    );
  }
  if (!buku) return <p>Buku tidak ditemukan</p>;
  return (
    <article>
      <h1>{buku.judul}</h1>
      <p>{buku.penulis}</p>
    </article>
  );
}
