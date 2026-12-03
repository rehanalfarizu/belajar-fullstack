import { test, expect, vi, beforeEach, afterEach } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { siapkanApi, buka, SARI, DEWI, galat } from "./bantu.jsx";

afterEach(() => vi.restoreAllMocks());

test("detail buku", async () => {
  siapkanApi();
  buka("/buku/7");
  expect(await screen.findByRole("heading", { level: 1, name: "Sapiens" })).toBeInTheDocument();
  expect(screen.getByText("Yuval Noah Harari · 2011 · nonfiksi")).toBeInTheDocument();
  expect(screen.getByText("Tersedia (2)")).toBeInTheDocument();
  expect(document.title).toBe("Sapiens · Perpustakaan");
});

test("tidak ditemukan", async () => {
  siapkanApi();
  buka("/buku/99");
  expect(await screen.findByRole("heading", { name: "Buku tidak ditemukan" })).toBeInTheDocument();
});

test("belum login: ajakan masuk", async () => {
  siapkanApi();
  buka("/buku/7");
  expect(await screen.findByRole("link", { name: "Masuk untuk meminjam" })).toHaveAttribute("href", "/masuk");
  expect(screen.queryByRole("button", { name: "Pinjam buku ini" })).toBeNull();
});

test("anggota meminjam", async () => {
  const user = userEvent.setup();
  const api = siapkanApi(SARI);
  buka("/buku/7");
  await user.click(await screen.findByRole("button", { name: "Pinjam buku ini" }));
  expect(api.pinjam).toHaveBeenCalledWith({ bukuId: 7 });
  expect(await screen.findByText("Berhasil dipinjam. Jatuh tempo 2026-12-03.")).toHaveAttribute("role", "status");
});

test("pinjam ditolak server", async () => {
  const user = userEvent.setup();
  const api = siapkanApi(SARI);
  api.pinjam.mockRejectedValue(galat(409, "Batas pinjam tercapai"));
  buka("/buku/7");
  await user.click(await screen.findByRole("button", { name: "Pinjam buku ini" }));
  expect(await screen.findByRole("alert")).toHaveTextContent("Batas pinjam tercapai");
});

test("stok habis: tombol nonaktif; petugas tidak melihat tombol", async () => {
  siapkanApi(SARI);
  const { unmount } = buka("/buku/2");
  expect(await screen.findByRole("button", { name: "Pinjam buku ini" })).toBeDisabled();
  unmount();
  siapkanApi(DEWI);
  buka("/buku/7");
  await screen.findByRole("heading", { name: "Sapiens" });
  expect(screen.queryByRole("button", { name: "Pinjam buku ini" })).toBeNull();
});
