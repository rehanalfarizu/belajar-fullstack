function KartuBuku({ judul, penulis, stok = 0 }) {
  return (
    <article>
      <h2>{judul}</h2>
      <p>{penulis}</p>
      <p>{stok > 0 ? `Tersedia: ${stok}` : "Habis"}</p>
    </article>
  );
}

export default function Katalog() {
  return (
    <main>
      <h1>Katalog</h1>
      <KartuBuku judul="Laskar Pelangi" penulis="Andrea Hirata" stok={3} />
      <KartuBuku judul="Sang Pemimpi" penulis="Andrea Hirata" />
      <KartuBuku judul="Sapiens" penulis="Yuval Noah Harari" stok={2} />
    </main>
  );
}
