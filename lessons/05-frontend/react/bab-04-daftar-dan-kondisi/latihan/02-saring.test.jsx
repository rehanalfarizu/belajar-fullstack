// Uji otomatis. Jangan diubah. Soal ada di 02-saring.jsx.
import { test, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SaringKatalog from "./02-saring.jsx";
const judul = () => screen.getAllByRole("listitem").map((li) => li.textContent);
test("awal", () => {
  render(<SaringKatalog />);
  expect(screen.getByText("Menampilkan 12 dari 12 buku")).toBeInTheDocument();
});
test("gabungan", async () => {
  const user = userEvent.setup();
  render(<SaringKatalog />);
  await user.type(screen.getByLabelText("Cari"), "ANDREA");
  expect(screen.getByText("Menampilkan 2 dari 12 buku")).toBeInTheDocument();
  await user.click(screen.getByLabelText("Hanya yang tersedia"));
  expect(judul()).toEqual(["Laskar Pelangi"]);
  await user.clear(screen.getByLabelText("Cari"));
  await user.selectOptions(screen.getByLabelText("Kategori"), "teknologi");
  expect(judul()).toEqual(["Clean Code", "Eloquent JavaScript"]);
});
test("kosong", async () => {
  const user = userEvent.setup();
  render(<SaringKatalog />);
  await user.type(screen.getByLabelText("Cari"), "harry potter");
  expect(screen.getByText("Tidak ada buku yang cocok")).toBeInTheDocument();
  expect(screen.queryByRole("list")).toBeNull();
});
