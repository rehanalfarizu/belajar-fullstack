import { memo, useCallback, useMemo, useState } from "react";

function hitungLambat(angka) {
  let hasil = 0;
  for (let i = 0; i < 2_000_000; i++) hasil += angka[i % angka.length];
  return hasil;
}

const Tombol = memo(function Tombol({ onKlik, children }) {
  console.log("render Tombol", children);
  return <button onClick={onKlik}>{children}</button>;
});

export default function Memo() {
  const [teks, setTeks] = useState("");
  const [angka, setAngka] = useState([1, 2, 3]);

  const total = useMemo(() => hitungLambat(angka), [angka]);           // dihitung ulang hanya kalau angka berubah
  const tambah = useCallback(() => setAngka((a) => [...a, a.length + 1]), []);  // fungsi yang sama setiap render

  return (
    <div>
      <label htmlFor="t">Ketik bebas</label>
      <input id="t" value={teks} onChange={(e) => setTeks(e.target.value)} />
      <p>Total: {total}</p>
      <Tombol onKlik={tambah}>Tambah angka</Tombol>
    </div>
  );
}
