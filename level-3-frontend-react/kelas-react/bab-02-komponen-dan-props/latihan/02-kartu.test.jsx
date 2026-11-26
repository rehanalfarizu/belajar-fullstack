// Uji otomatis. Jangan diubah. Soal ada di 02-kartu.jsx.
import { test, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Contoh, { KartuBuku } from "./02-kartu.jsx";
const sapiens = { judul: "Sapiens", penulis: "Yuval Noah Harari", tahun: 2011, stok: 2 };
test("kartu", () => {
  render(<KartuBuku buku={sapiens} />);
  const k = screen.getByRole("article");
  expect(within(k).getByRole("heading", { level: 2 })).toHaveTextContent("Sapiens");
  expect(k).toHaveTextContent("Yuval Noah Harari (2011)");
  expect(k).toHaveTextContent("Tersedia (2)");
});
test("tingkat heading", () => {
  render(<KartuBuku buku={sapiens} tingkat={3} />);
  expect(screen.getByRole("heading", { level: 3 })).toBeInTheDocument();
});
test("contoh tiga kartu", () => {
  render(<Contoh />);
  expect(screen.getAllByRole("article")).toHaveLength(3);
  expect(screen.getByText("Habis")).toBeInTheDocument();
});
