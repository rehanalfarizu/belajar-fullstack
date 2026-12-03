import { createContext, useContext, useState } from "react";

const TemaContext = createContext(null);

export function PenyediaTema({ awal = "terang", children }) {
  const [tema, setTema] = useState(awal);
  const alihkan = () => setTema((t) => (t === "terang" ? "gelap" : "terang"));
  return (
    <TemaContext value={{ tema, alihkan }}>
      <div data-tema={tema}>{children}</div>
    </TemaContext>
  );
}

export function useTema() {
  const isi = useContext(TemaContext);
  if (!isi) throw new Error("useTema harus dipakai di dalam PenyediaTema");
  return isi;
}

export function TombolTema() {
  const { tema, alihkan } = useTema();
  return <button onClick={alihkan}>{tema === "terang" ? "Mode gelap" : "Mode terang"}</button>;
}

export default function Contoh() {
  return (
    <PenyediaTema>
      <TombolTema />
      <p>Isi halaman</p>
    </PenyediaTema>
  );
}
