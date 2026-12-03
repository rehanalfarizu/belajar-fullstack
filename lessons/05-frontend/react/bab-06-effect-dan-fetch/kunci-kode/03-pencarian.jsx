import { useEffect, useState } from "react";

export default function Pencarian({ cari }) {
  const [kata, setKata] = useState("");
  const [hasil, setHasil] = useState(null);     // null = belum ada pencarian
  const [mencari, setMencari] = useState(false);

  const bersih = kata.trim();

  useEffect(() => {
    if (!bersih) {
      setHasil(null);
      setMencari(false);
      return;
    }
    const pengendali = new AbortController();
    const jeda = setTimeout(() => {
      setMencari(true);
      cari(bersih, { signal: pengendali.signal })
        .then((data) => {
          if (!pengendali.signal.aborted) {
            setHasil(data);
            setMencari(false);
          }
        })
        .catch((e) => {
          if (e.name !== "AbortError") setMencari(false);
        });
    }, 300);
    return () => {
      clearTimeout(jeda);
      pengendali.abort();
    };
  }, [bersih, cari]);

  return (
    <div>
      <label htmlFor="cari">Cari judul</label>
      <input id="cari" type="search" value={kata} onChange={(e) => setKata(e.target.value)} />
      {mencari && <p role="status">Mencari...</p>}
      {!mencari && hasil && hasil.length === 0 && <p>Tidak ada hasil untuk "{bersih}"</p>}
      {!mencari && hasil && hasil.length > 0 && (
        <ul>
          {hasil.map((b) => (
            <li key={b.id}>{b.judul}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
