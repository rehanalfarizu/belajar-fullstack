import { NavLink, Outlet, useNavigate } from "react-router";
import { useAuth } from "../auth.jsx";

export default function TataLetak() {
  const { pengguna, keluar } = useAuth();
  const navigate = useNavigate();

  async function klikKeluar() {
    await keluar();
    navigate("/");
  }

  return (
    <>
      <header>
        <strong>Perpustakaan Amikom</strong>
        <nav aria-label="Utama">
          <NavLink to="/" end>
            Katalog
          </NavLink>{" "}
          {pengguna && <NavLink to="/pinjaman">Pinjaman</NavLink>}{" "}
          {pengguna?.peran === "petugas" && <NavLink to="/laporan">Laporan</NavLink>}
        </nav>
        {pengguna ? (
          <p>
            Halo, {pengguna.nama} <button onClick={klikKeluar}>Keluar</button>
          </p>
        ) : (
          <NavLink to="/masuk">Masuk</NavLink>
        )}
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
