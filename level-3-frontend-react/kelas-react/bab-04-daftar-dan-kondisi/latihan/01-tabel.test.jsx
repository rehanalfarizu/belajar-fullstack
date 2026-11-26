// Uji otomatis. Jangan diubah. Soal ada di 01-tabel.jsx.
import { test, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TabelKatalog from "./01-tabel.jsx";
import { BUKU } from "./buku.js";
test("tabel", () => {
  render(<TabelKatalog />);
  const t = screen.getByRole("table", { name: "Katalog" });
  const baris = within(t).getAllByRole("row");
  expect(baris).toHaveLength(13);
  expect(within(baris[0]).getAllByRole("columnheader").map((h) => h.textContent)).toEqual(["Judul", "Penulis", "Tahun", "Stok"]);
  expect(within(baris[1]).getAllByRole("cell").map((c) => c.textContent)).toEqual(["Anak Semua Bangsa", "Pramoedya Ananta Toer", "1981", "1"]);
  expect(within(baris[3]).getAllByRole("cell")[3]).toHaveTextContent("Habis");
  expect(BUKU[0].judul).toBe("Laskar Pelangi");
});
