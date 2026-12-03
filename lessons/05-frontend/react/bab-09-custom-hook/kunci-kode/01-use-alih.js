import { useState } from "react";

export function useAlih(awal = false) {
  const [nilai, setNilai] = useState(awal);
  const alihkan = () => setNilai((n) => !n);
  return [nilai, alihkan, setNilai];
}
