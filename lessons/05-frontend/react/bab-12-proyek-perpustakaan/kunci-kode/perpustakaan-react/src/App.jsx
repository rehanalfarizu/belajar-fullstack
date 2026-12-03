import { Routes, Route, Link } from "react-router";
import { PenyediaAuth, WajibMasuk } from "./auth.jsx";
import TataLetak from "./komponen/TataLetak.jsx";
import Katalog from "./halaman/Katalog.jsx";
import Detail from "./halaman/Detail.jsx";
import Masuk from "./halaman/Masuk.jsx";
import Pinjaman from "./halaman/Pinjaman.jsx";
import Laporan from "./halaman/Laporan.jsx";

function TidakAda() {
  return (
    <>
      <h1>Halaman tidak ditemukan</h1>
      <Link to="/">← Katalog</Link>
    </>
  );
}

export default function App() {
  return (
    <PenyediaAuth>
      <Routes>
        <Route element={<TataLetak />}>
          <Route index element={<Katalog />} />
          <Route path="buku/:id" element={<Detail />} />
          <Route path="masuk" element={<Masuk />} />
          <Route path="pinjaman" element={<WajibMasuk><Pinjaman /></WajibMasuk>} />
          <Route path="laporan" element={<WajibMasuk peran="petugas"><Laporan /></WajibMasuk>} />
          <Route path="*" element={<TidakAda />} />
        </Route>
      </Routes>
    </PenyediaAuth>
  );
}
