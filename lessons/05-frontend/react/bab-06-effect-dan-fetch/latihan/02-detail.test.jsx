// Uji otomatis. Jangan diubah. Soal ada di 02-detail.jsx.
import { test, expect, vi } from "vitest";
import { render, screen, within, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DetailBuku from "./02-detail.jsx";
function janji() {
  let selesai, gagal;
  const p = new Promise((a, b) => ((selesai = a), (gagal = b)));
  return { p, selesai, gagal };
}
test("memuat lalu berhasil", async () => {
  const ambil = vi.fn(async () => ({ judul: "Sapiens", penulis: "Yuval Noah Harari" }));
  render(<DetailBuku id={7} ambil={ambil} />);
  expect(screen.getByRole("status")).toHaveTextContent("Memuat...");
  expect(await screen.findByRole("heading", { name: "Sapiens" })).toBeInTheDocument();
  expect(screen.getByText("Yuval Noah Harari")).toBeInTheDocument();
  expect(ambil).toHaveBeenCalledWith(7);
});
test("tidak ditemukan", async () => {
  render(<DetailBuku id={99} ambil={async () => null} />);
  expect(await screen.findByText("Buku tidak ditemukan")).toBeInTheDocument();
});
test("error lalu coba lagi", async () => {
  const user = userEvent.setup();
  const ambil = vi.fn().mockRejectedValueOnce(new Error("Server mati")).mockResolvedValueOnce({ judul: "Sapiens", penulis: "Harari" });
  render(<DetailBuku id={7} ambil={ambil} />);
  expect(await screen.findByText("Gagal memuat: Server mati")).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Coba lagi" }));
  expect(await screen.findByRole("heading", { name: "Sapiens" })).toBeInTheDocument();
  expect(ambil).toHaveBeenCalledTimes(2);
});
test("jawaban basi diabaikan", async () => {
  const lama = janji();
  const baru = janji();
  const ambil = vi.fn((id) => (id === 1 ? lama.p : baru.p));
  const { rerender } = render(<DetailBuku id={1} ambil={ambil} />);
  rerender(<DetailBuku id={2} ambil={ambil} />);
  await act(async () => baru.selesai({ judul: "Buku Dua", penulis: "B" }));
  await act(async () => lama.selesai({ judul: "Buku Satu", penulis: "A" }));
  expect(screen.getByRole("heading")).toHaveTextContent("Buku Dua");
});
