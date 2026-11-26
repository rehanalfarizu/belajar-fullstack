// Uji otomatis. Jangan diubah. Soal ada di 03-kerangka.jsx.
import { test, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HalamanKatalog, { Kerangka } from "./03-kerangka.jsx";
test("tanpa samping", () => {
  render(<Kerangka judul="Tentang"><p>Isi halaman</p></Kerangka>);
  expect(within(screen.getByRole("banner")).getByRole("heading", { level: 1 })).toHaveTextContent("Tentang");
  expect(within(screen.getByRole("main")).getByText("Isi halaman")).toBeInTheDocument();
  expect(screen.queryByRole("complementary")).toBeNull();
  expect(screen.getByRole("contentinfo")).toHaveTextContent("© 2026 Perpustakaan Amikom");
});
test("dengan samping", () => {
  render(<Kerangka judul="X" samping={<p>Jam buka</p>}>isi</Kerangka>);
  expect(within(screen.getByRole("complementary")).getByText("Jam buka")).toBeInTheDocument();
});
test("halaman katalog", () => {
  render(<HalamanKatalog />);
  expect(within(screen.getByRole("main")).getAllByRole("article").length).toBeGreaterThan(0);
  expect(screen.getByRole("complementary")).toBeInTheDocument();
});
