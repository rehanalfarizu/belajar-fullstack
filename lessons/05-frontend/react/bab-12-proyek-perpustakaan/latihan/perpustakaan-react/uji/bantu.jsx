// Alat bantu uji proyek. Jangan diubah.
import { vi } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter, Routes, Route, useLocation } from "react-router";
import App from "../src/App.jsx";
import * as api from "../src/api.js";

export const BUKU = [
  { id: 1, judul: "Laskar Pelangi", penulis: "Andrea Hirata", kategori: "fiksi", tahun: 2005, stok: 3 },
  { id: 2, judul: "Sang Pemimpi", penulis: "Andrea Hirata", kategori: "fiksi", tahun: 2006, stok: 0 },
  { id: 7, judul: "Sapiens", penulis: "Yuval Noah Harari", kategori: "nonfiksi", tahun: 2011, stok: 2 },
];
export const SARI = { id: 2, nama: "Sari Wulandari", peran: "anggota", anggotaId: 1 };
export const DEWI = { id: 1, nama: "Dewi Anggraini", peran: "petugas", anggotaId: null };

export function galat(status, pesan) {
  const e = new Error(pesan);
  e.status = status;
  return e;
}

// Semua fungsi api diganti tiruan. Bawaan: belum login, katalog berisi BUKU.
export function siapkanApi(pengguna = null) {
  vi.spyOn(api, "saya").mockImplementation(async () => {
    if (!pengguna) throw galat(401, "Belum login");
    return pengguna;
  });
  vi.spyOn(api, "daftarBuku").mockResolvedValue({ data: BUKU, halaman: 1, per: 10, total: 3 });
  vi.spyOn(api, "detailBuku").mockImplementation(async (id) => {
    const b = BUKU.find((x) => x.id === Number(id));
    if (!b) throw galat(404, "Buku tidak ditemukan");
    return b;
  });
  vi.spyOn(api, "masuk").mockResolvedValue({});
  vi.spyOn(api, "keluar").mockResolvedValue(null);
  vi.spyOn(api, "pinjam").mockResolvedValue({ id: 11, anggotaId: 1, bukuId: 7, tanggalPinjam: "2026-11-26", jatuhTempo: "2026-12-03" });
  vi.spyOn(api, "daftarPeminjaman").mockResolvedValue([]);
  vi.spyOn(api, "kembalikan").mockResolvedValue({ id: 2, tanggalKembali: "2026-11-26", terlambatHari: 9, denda: 9000 });
  vi.spyOn(api, "ringkasan").mockResolvedValue({ judul: 12, stok: 19, dipinjam: 5, terlambat: 3, anggota: 6 });
  return api;
}

function Alamat() {
  const l = useLocation();
  return <div aria-label="alamat">{l.pathname + l.search}</div>;
}

export function buka(alamat = "/") {
  return render(
    <MemoryRouter initialEntries={[alamat]}>
      <App />
      <Routes>
        <Route path="*" element={<Alamat />} />
      </Routes>
    </MemoryRouter>,
  );
}
