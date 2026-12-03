import { useEffect, useState } from "react";

// Custom hook: fungsi biasa yang namanya diawali "use" dan memanggil hook lain.
export function usePenyimpanan(kunci, awal) {
  const [nilai, setNilai] = useState(() => {
    try {
      const tersimpan = localStorage.getItem(kunci);
      return tersimpan === null ? awal : JSON.parse(tersimpan);
    } catch {
      return awal;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(kunci, JSON.stringify(nilai));
    } catch {
      // penyimpanan penuh atau diblokir: aplikasi tetap jalan
    }
  }, [kunci, nilai]);

  return [nilai, setNilai];
}

export default function Catatan() {
  const [catatan, setCatatan] = usePenyimpanan("catatan-pustakawan", "");
  return (
    <div>
      <label htmlFor="catatan">Catatan (tersimpan otomatis)</label>
      <textarea id="catatan" value={catatan} onChange={(e) => setCatatan(e.target.value)} />
      <p>{catatan.length} karakter</p>
    </div>
  );
}
