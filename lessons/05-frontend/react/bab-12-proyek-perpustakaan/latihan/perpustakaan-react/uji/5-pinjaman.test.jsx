import { test, expect, vi, beforeEach, afterEach } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { siapkanApi, buka, SARI, DEWI } from "./bantu.jsx";

afterEach(() => vi.restoreAllMocks());

const DATA = [
  { id: 1, anggota: { id: 1, nama: "Sari Wulandari" }, buku: { id: 1, judul: "Laskar Pelangi" }, tanggalPinjam: "2026-11-02", jatuhTempo: "2026-11-09", tanggalKembali: "2026-11-08", status: "selesai" },
  { id: 2, anggota: { id: 1, nama: "Sari Wulandari" }, buku: { id: 7, judul: "Sapiens" }, tanggalPinjam: "2026-11-10", jatuhTempo: "2026-11-17", tanggalKembali: null, status: "terlambat" },
  { id: 4, anggota: { id: 2, nama: "Dodi Pratama" }, buku: { id: 10, judul: "Clean Code" }, tanggalPinjam: "2026-11-25", jatuhTempo: "2026-12-02", tanggalKembali: null, status: "dipinjam" },
];

test("anggota melihat pinjamannya tanpa kolom anggota dan aksi", async () => {
  const api = siapkanApi(SARI);
  api.daftarPeminjaman.mockResolvedValue(DATA.slice(0, 2));
  buka("/pinjaman");
  expect(await screen.findByRole("heading", { name: "Pinjaman saya" })).toBeInTheDocument();
  const tabel = await screen.findByRole("table");
  expect(within(tabel).getAllByRole("columnheader").map((h) => h.textContent)).toEqual(["Judul", "Jatuh tempo", "Status"]);
  expect(within(tabel).getAllByRole("row")[2]).toHaveTextContent("Sapiens2026-11-17Terlambat");
  expect(screen.queryByRole("button", { name: /Kembalikan/ })).toBeNull();
});

test("filter status memanggil API", async () => {
  const user = userEvent.setup();
  const api = siapkanApi(SARI);
  buka("/pinjaman");
  expect(await screen.findByText("Belum ada peminjaman.")).toBeInTheDocument();
  await user.selectOptions(screen.getByLabelText("Status"), "terlambat");
  expect(api.daftarPeminjaman).toHaveBeenLastCalledWith("terlambat");
});

test("petugas mengembalikan buku dan melihat denda", async () => {
  const user = userEvent.setup();
  const api = siapkanApi(DEWI);
  api.daftarPeminjaman.mockResolvedValue(DATA);
  buka("/pinjaman");
  expect(await screen.findByRole("heading", { name: "Semua peminjaman" })).toBeInTheDocument();
  await screen.findByRole("table");
  expect(screen.getByText("Dodi Pratama")).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Kembalikan Laskar Pelangi" })).toBeNull();
  await user.click(screen.getByRole("button", { name: "Kembalikan Sapiens" }));
  expect(api.kembalikan).toHaveBeenCalledWith(2);
  expect(await screen.findByText(/Sapiens dikembalikan\. Denda Rp\s?9\.000\./)).toHaveAttribute("role", "status");
  expect(api.daftarPeminjaman).toHaveBeenCalledTimes(2);
});

test("laporan hanya untuk petugas", async () => {
  siapkanApi(SARI);
  const { unmount } = buka("/laporan");
  expect(await screen.findByRole("alert")).toHaveTextContent("Halaman ini khusus petugas.");
  unmount();
  siapkanApi(DEWI);
  buka("/laporan");
  expect(await screen.findByText("Sedang dipinjam")).toBeInTheDocument();
  expect(screen.getByText("19")).toBeInTheDocument();
});

test("404", async () => {
  siapkanApi();
  buka("/tidak-ada");
  expect(await screen.findByRole("heading", { name: "Halaman tidak ditemukan" })).toBeInTheDocument();
});
