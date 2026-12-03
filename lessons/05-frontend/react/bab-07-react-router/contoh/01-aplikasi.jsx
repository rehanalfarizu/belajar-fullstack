import { MemoryRouter, Routes, Route, Link, NavLink, Outlet, useParams, useNavigate } from "react-router";
import { BUKU } from "./buku.js";

function TataLetak() {
  return (
    <>
      <nav>
        <NavLink to="/">Beranda</NavLink> | <NavLink to="/buku">Katalog</NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  );
}

function Beranda() {
  return <h1>Perpustakaan Amikom</h1>;
}

function Katalog() {
  return (
    <>
      <h1>Katalog</h1>
      <ul>
        {BUKU.slice(0, 3).map((b) => (
          <li key={b.id}>
            <Link to={`/buku/${b.id}`}>{b.judul}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const buku = BUKU.find((b) => b.id === Number(id));
  if (!buku) return <p>Buku tidak ditemukan.</p>;
  return (
    <>
      <h1>{buku.judul}</h1>
      <p>{buku.penulis}</p>
      <button onClick={() => navigate("/buku")}>Kembali ke katalog</button>
    </>
  );
}

function TidakAda() {
  return <h1>Halaman tidak ditemukan</h1>;
}

export function Rute() {
  return (
    <Routes>
      <Route element={<TataLetak />}>
        <Route index element={<Beranda />} />
        <Route path="buku" element={<Katalog />} />
        <Route path="buku/:id" element={<Detail />} />
        <Route path="*" element={<TidakAda />} />
      </Route>
    </Routes>
  );
}

// Di galeri dipakai MemoryRouter. Di aplikasi sungguhan: BrowserRouter di main.jsx.
export default function Aplikasi() {
  return (
    <MemoryRouter>
      <Rute />
    </MemoryRouter>
  );
}
