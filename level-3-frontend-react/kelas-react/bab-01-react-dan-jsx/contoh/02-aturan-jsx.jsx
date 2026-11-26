export default function AturanJsx() {
  const merah = { color: "crimson", fontWeight: "bold" };
  return (
    <>
      <label htmlFor="cari" className="label-kecil">
        Cari buku
      </label>
      <input id="cari" type="search" placeholder="judul atau penulis" />
      <img src="/sampul.jpg" alt="Sampul Laskar Pelangi" width={80} />
      <p style={merah}>Denda dihitung per hari.</p>
      {/* komentar di dalam JSX ditulis seperti ini */}
    </>
  );
}
