import { useState } from "react";

export default function Jebakan() {
  const [n, setN] = useState(0);

  function tambahTigaSalah() {
    setN(n + 1);
    setN(n + 1);
    setN(n + 1);
  }

  function tambahTigaBenar() {
    setN((lama) => lama + 1);
    setN((lama) => lama + 1);
    setN((lama) => lama + 1);
  }

  return (
    <div>
      <p>Nilai: {n}</p>
      <button onClick={tambahTigaSalah}>+3 salah</button>
      <button onClick={tambahTigaBenar}>+3 benar</button>
    </div>
  );
}
