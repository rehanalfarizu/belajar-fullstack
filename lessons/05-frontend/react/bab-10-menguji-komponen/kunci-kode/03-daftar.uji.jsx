import { test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DaftarBuku from "./daftar-buku.jsx";

test("memuat lalu tampil, habis ditandai", async () => {
  const ambil = vi.fn().mockResolvedValue([
    { id: 1, judul: "Sapiens", stok: 0 },
    { id: 2, judul: "Clean Code", stok: 1 },
  ]);
  render(<DaftarBuku ambil={ambil} />);
  expect(screen.getByRole("status")).toHaveTextContent("Memuat...");
  const item = await screen.findAllByRole("listitem");
  expect(item.map((li) => li.textContent)).toEqual(["Sapiens (habis)", "Clean Code"]);
});

test("kosong", async () => {
  render(<DaftarBuku ambil={vi.fn().mockResolvedValue([])} />);
  expect(await screen.findByText("Belum ada buku.")).toBeInTheDocument();
});

test("error dan coba lagi", async () => {
  const user = userEvent.setup();
  const ambil = vi.fn().mockRejectedValueOnce(new Error("Server mati")).mockResolvedValueOnce([{ id: 1, judul: "Sapiens", stok: 2 }]);
  render(<DaftarBuku ambil={ambil} />);
  expect(await screen.findByRole("alert")).toHaveTextContent("Gagal: Server mati");
  await user.click(screen.getByRole("button", { name: "Coba lagi" }));
  expect(await screen.findByText("Sapiens")).toBeInTheDocument();
  expect(ambil).toHaveBeenCalledTimes(2);
});
