const buku = { judul: "Laskar Pelangi", penulis: "Andrea Hirata", tahun: 2005, stok: 3 };

export default function Halo() {
  const umur = 2026 - buku.tahun;
  return (
    <article>
      <h1>{buku.judul}</h1>
      <p>
        {buku.penulis} · terbit {umur} tahun lalu
      </p>
      <p>Stok: {buku.stok > 0 ? buku.stok : "habis"}</p>
    </article>
  );
}
