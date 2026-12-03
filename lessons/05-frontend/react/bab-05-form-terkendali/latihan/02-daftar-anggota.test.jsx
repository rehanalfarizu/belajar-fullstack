// Uji otomatis. Jangan diubah. Soal ada di 02-daftar-anggota.jsx.
import { test, expect, vi } from "vitest";
import { render, screen, within, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DaftarAnggota, { validasi } from "./02-daftar-anggota.jsx";
test("validasi murni", () => {
  expect(validasi({ nama: " Al ", nim: "1", prodi: "" })).toEqual({ nama: "Nama minimal 3 huruf", nim: "Format NIM salah", prodi: "Pilih program studi" });
  expect(validasi({ nama: "Sari", nim: "22.11.0001", prodi: "Informatika" })).toEqual({});
});
test("error, fokus, lalu daftar", async () => {
  const user = userEvent.setup();
  const onDaftar = vi.fn();
  render(<DaftarAnggota onDaftar={onDaftar} />);
  await user.type(screen.getByLabelText("Nama"), "Sari Wulandari");
  await user.click(screen.getByRole("button", { name: "Daftar" }));
  const nim = screen.getByLabelText("NIM");
  expect(nim).toHaveAttribute("aria-invalid", "true");
  expect(nim).toHaveAccessibleDescription("Format NIM salah");
  expect(nim).toHaveFocus();
  expect(screen.getByLabelText("Nama")).not.toHaveAttribute("aria-invalid", "true");
  expect(onDaftar).not.toHaveBeenCalled();
  await user.type(nim, "22.11.0001");
  await user.selectOptions(screen.getByLabelText("Program studi"), "Informatika");
  await user.click(screen.getByRole("button", { name: "Daftar" }));
  expect(onDaftar).toHaveBeenCalledWith({ nama: "Sari Wulandari", nim: "22.11.0001", prodi: "Informatika" });
});
