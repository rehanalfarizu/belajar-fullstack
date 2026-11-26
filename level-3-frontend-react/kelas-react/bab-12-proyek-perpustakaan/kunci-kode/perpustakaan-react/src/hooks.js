import { useEffect, useState } from "react";

// useAmbil dari bab 9 Level 3.
export function useAmbil(ambil, deps) {
  const [keadaan, setKeadaan] = useState({ data: null, memuat: true, error: null });
  const [percobaan, setPercobaan] = useState(0);

  useEffect(() => {
    let aktif = true;
    setKeadaan((lama) => ({ ...lama, memuat: true, error: null }));
    ambil().then(
      (data) => aktif && setKeadaan({ data, memuat: false, error: null }),
      (e) => aktif && setKeadaan({ data: null, memuat: false, error: e.message }),
    );
    return () => {
      aktif = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, percobaan]);

  return { ...keadaan, ulangi: () => setPercobaan((n) => n + 1) };
}
