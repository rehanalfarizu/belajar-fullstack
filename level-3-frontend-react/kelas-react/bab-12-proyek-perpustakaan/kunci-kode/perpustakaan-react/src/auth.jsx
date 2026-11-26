import { createContext, useContext, useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router";
import * as api from "./api.js";

const AuthContext = createContext(null);

export function PenyediaAuth({ children }) {
  const [pengguna, setPengguna] = useState(null);
  const [siap, setSiap] = useState(false);   // sudah tahu login atau belum

  useEffect(() => {
    api
      .saya()
      .then(setPengguna, () => setPengguna(null))
      .finally(() => setSiap(true));
  }, []);

  async function masuk(email, password) {
    await api.masuk(email, password);
    setPengguna(await api.saya());
  }

  async function keluar() {
    await api.keluar();
    setPengguna(null);
  }

  return <AuthContext value={{ pengguna, siap, masuk, keluar }}>{children}</AuthContext>;
}

export function useAuth() {
  const isi = useContext(AuthContext);
  if (!isi) throw new Error("useAuth harus dipakai di dalam PenyediaAuth");
  return isi;
}

// Bungkus halaman yang butuh login. peran (opsional) membatasi lebih jauh.
export function WajibMasuk({ peran, children }) {
  const { pengguna, siap } = useAuth();
  const lokasi = useLocation();
  if (!siap) return <p role="status">Memeriksa sesi...</p>;
  if (!pengguna) return <Navigate to="/masuk" replace state={{ dari: lokasi.pathname }} />;
  if (peran && pengguna.peran !== peran) return <p role="alert">Halaman ini khusus {peran}.</p>;
  return children;
}
