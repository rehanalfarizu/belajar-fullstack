export default function Lencana({ stok = 0 }) {
  const ada = stok > 0;
  return <span className={`lencana ${ada ? "tersedia" : "habis"}`}>{ada ? `Tersedia (${stok})` : "Habis"}</span>;
}
