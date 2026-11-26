function Panel({ judul, children }) {
  return (
    <section style={{ border: "1px solid #ccc", padding: "0 1rem", marginBottom: "1rem" }}>
      <h2>{judul}</h2>
      {children}
    </section>
  );
}

export default function Beranda() {
  return (
    <>
      <Panel judul="Pengumuman">
        <p>Perpustakaan tutup 25 Desember.</p>
      </Panel>
      <Panel judul="Jam buka">
        <ul>
          <li>Senin–Jumat: 08.00–16.00</li>
          <li>Sabtu: 08.00–12.00</li>
        </ul>
      </Panel>
    </>
  );
}
