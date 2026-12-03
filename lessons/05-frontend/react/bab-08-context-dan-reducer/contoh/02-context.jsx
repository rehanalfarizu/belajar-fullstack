import { createContext, useContext, useState } from "react";

const PenggunaContext = createContext(null);

function PenyediaPengguna({ children }) {
  const [pengguna, setPengguna] = useState(null);
  const masuk = (nama) => setPengguna({ nama });
  const keluar = () => setPengguna(null);
  return <PenggunaContext value={{ pengguna, masuk, keluar }}>{children}</PenggunaContext>;
}

function usePengguna() {
  const isi = useContext(PenggunaContext);
  if (!isi) throw new Error("usePengguna harus dipakai di dalam PenyediaPengguna");
  return isi;
}

// Dua komponen yang berjauhan, tanpa saling mengoper props
function Kepala() {
  const { pengguna, keluar } = usePengguna();
  return (
    <header>
      {pengguna ? (
        <p>
          Halo, {pengguna.nama} <button onClick={keluar}>Keluar</button>
        </p>
      ) : (
        <p>Belum masuk</p>
      )}
    </header>
  );
}

function HalamanMasuk() {
  const { pengguna, masuk } = usePengguna();
  if (pengguna) return <p>Selamat membaca.</p>;
  return <button onClick={() => masuk("Sari")}>Masuk sebagai Sari</button>;
}

export default function Aplikasi() {
  return (
    <PenyediaPengguna>
      <Kepala />
      <main>
        <HalamanMasuk />
      </main>
    </PenyediaPengguna>
  );
}
