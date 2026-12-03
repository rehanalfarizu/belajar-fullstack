// Uji otomatis. Jangan diubah. Soal ada di 01-kartu-buku.jsx.
import { test, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import KartuBuku from "./01-kartu-buku.jsx";
test("isi kartu", () => {
  render(<KartuBuku />);
  const kartu = screen.getByRole("article");
  expect(within(kartu).getByRole("heading")).toHaveTextContent("Bumi Manusia");
  expect(kartu).toHaveTextContent("Pramoedya Ananta Toer · 1980");
  expect(kartu).toHaveTextContent("Kategori: fiksi");
});
