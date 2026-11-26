// Uji otomatis. Jangan diubah. Soal ada di 01-stok.jsx.
import { test, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PengaturStok from "./01-stok.jsx";
test("naik turun", async () => {
  const user = userEvent.setup();
  render(<PengaturStok />);
  expect(screen.getByText("Stok: 3")).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "+" }));
  await user.click(screen.getByRole("button", { name: "+" }));
  expect(screen.getByText("Stok: 5")).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "−" }));
  expect(screen.getByText("Stok: 4")).toBeInTheDocument();
});
test("batas bawah", async () => {
  const user = userEvent.setup();
  render(<PengaturStok awal={1} />);
  const kurang = screen.getByRole("button", { name: "−" });
  await user.click(kurang);
  expect(screen.getByText("Stok: 0")).toBeInTheDocument();
  expect(kurang).toBeDisabled();
});
test("batas atas", async () => {
  const user = userEvent.setup();
  render(<PengaturStok awal={9} />);
  const tambah = screen.getByRole("button", { name: "+" });
  await user.click(tambah);
  expect(tambah).toBeDisabled();
  expect(screen.getByText("Stok: 10")).toBeInTheDocument();
});
