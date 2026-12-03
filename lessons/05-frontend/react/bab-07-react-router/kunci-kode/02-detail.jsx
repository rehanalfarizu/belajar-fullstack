import { MemoryRouter, Routes, Route, Link, useParams } from "react-router";
import { useEffect } from "react";
import { BUKU } from "./buku.js";

function Katalog() {
  return (
    <>
      <h1>Katalog</h1>
      <ul>
        {BUKU.map((b) => (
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
  const buku = BUKU.find((b) => b.id === Number(id));

  useEffect(() => {
    if (buku) document.title = `${buku.judul} · Perpustakaan`;
  }, [buku]);

  return (
    <>
      {buku ? (
        <>
          <h1>{buku.judul}</h1>
          <p>
            {buku.penulis} · {buku.tahun}
          </p>
        </>
      ) : (
        <h1>Buku tidak ditemukan</h1>
      )}
      <Link to="/buku">← Katalog</Link>
    </>
  );
}

export function Rute() {
  return (
    <Routes>
      <Route path="/buku" element={<Katalog />} />
      <Route path="/buku/:id" element={<Detail />} />
    </Routes>
  );
}

export default function Aplikasi() {
  return (
    <MemoryRouter initialEntries={["/buku"]}>
      <Rute />
    </MemoryRouter>
  );
}
