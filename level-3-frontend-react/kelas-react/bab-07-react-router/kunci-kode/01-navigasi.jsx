import { MemoryRouter, Routes, Route, NavLink, Link, Outlet } from "react-router";

function TataLetak() {
  return (
    <>
      <nav aria-label="Utama">
        <NavLink to="/" end>
          Beranda
        </NavLink>{" "}
        <NavLink to="/buku">Katalog</NavLink> <NavLink to="/tentang">Tentang</NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  );
}

function TidakAda() {
  return (
    <>
      <h1>Halaman tidak ditemukan</h1>
      <Link to="/">Kembali ke beranda</Link>
    </>
  );
}

export function Rute() {
  return (
    <Routes>
      <Route element={<TataLetak />}>
        <Route index element={<h1>Beranda</h1>} />
        <Route path="buku" element={<h1>Katalog</h1>} />
        <Route path="tentang" element={<h1>Tentang kami</h1>} />
        <Route path="*" element={<TidakAda />} />
      </Route>
    </Routes>
  );
}

export default function Aplikasi() {
  return (
    <MemoryRouter>
      <Rute />
    </MemoryRouter>
  );
}
