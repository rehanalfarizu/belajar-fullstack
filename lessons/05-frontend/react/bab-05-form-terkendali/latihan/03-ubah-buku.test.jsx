// Uji otomatis. Jangan diubah. Soal ada di 03-ubah-buku.jsx.
import { test, expect, vi } from "vitest";
import { render, screen, within, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import UbahBuku from "./03-ubah-buku.jsx";
const awal = { judul: "Sapiens", penulis: "Yuval Noah Harari", kategori: "nonfiksi", tahun: 2011, stok: 2 };
test("terisi dan simpan nonaktif", () => {
  render(<UbahBuku awal={awal} />);
  expect(screen.getByLabelText("Judul")).toHaveValue("Sapiens");
  expect(screen.getByLabelText("Stok")).toHaveValue(2);
  expect(screen.getByLabelText("Kategori")).toHaveValue("nonfiksi");
  expect(screen.getByRole("button", { name: "Simpan" })).toBeDisabled();
});
test("ubah, batal, ubah, simpan", async () => {
  const user = userEvent.setup();
  const onSimpan = vi.fn();
  render(<UbahBuku awal={awal} onSimpan={onSimpan} />);
  const stok = screen.getByLabelText("Stok");
  await user.clear(stok);
  await user.type(stok, "5");
  expect(screen.getByRole("button", { name: "Simpan" })).toBeEnabled();
  await user.click(screen.getByRole("button", { name: "Batal" }));
  expect(stok).toHaveValue(2);
  expect(screen.getByRole("button", { name: "Simpan" })).toBeDisabled();
  await user.clear(stok);
  await user.type(stok, "5");
  await user.clear(screen.getByLabelText("Tahun"));
  await user.type(screen.getByLabelText("Judul"), "  ");
  await user.click(screen.getByRole("button", { name: "Simpan" }));
  expect(onSimpan).toHaveBeenCalledWith({ ...awal, stok: 5, tahun: null });
});
test("stok salah", async () => {
  const user = userEvent.setup();
  const onSimpan = vi.fn();
  render(<UbahBuku awal={awal} onSimpan={onSimpan} />);
  const stok = screen.getByLabelText("Stok");
  await user.clear(stok);
  await user.type(stok, "-1");
  await user.click(screen.getByRole("button", { name: "Simpan" }));
  expect(screen.getByText("Stok harus bilangan bulat ≥ 0")).toBeInTheDocument();
  expect(onSimpan).not.toHaveBeenCalled();
});
