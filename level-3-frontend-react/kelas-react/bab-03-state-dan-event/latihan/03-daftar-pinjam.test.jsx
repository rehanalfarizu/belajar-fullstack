// Uji otomatis. Jangan diubah. Soal ada di 03-daftar-pinjam.jsx.
import { test, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DaftarPinjam from "./03-daftar-pinjam.jsx";
const daftar = () => screen.getByRole("list", { name: "Daftar pinjam" });
test("kosong", () => {
  render(<DaftarPinjam />);
  expect(screen.getByText("Belum ada buku dipilih")).toBeInTheDocument();
});
test("pinjam, tidak dobel, batal", async () => {
  const user = userEvent.setup();
  render(<DaftarPinjam />);
  await user.click(screen.getByRole("button", { name: "Pinjam Sapiens" }));
  expect(within(daftar()).getAllByRole("listitem")).toHaveLength(1);
  expect(screen.getByRole("button", { name: "Pinjam Sapiens" })).toBeDisabled();
  await user.click(screen.getByRole("button", { name: "Batal Sapiens" }));
  expect(screen.getByText("Belum ada buku dipilih")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Pinjam Sapiens" })).toBeEnabled();
});
test("penuh", async () => {
  const user = userEvent.setup();
  render(<DaftarPinjam />);
  for (const j of ["Laskar Pelangi", "Bumi Manusia", "Clean Code"]) await user.click(screen.getByRole("button", { name: `Pinjam ${j}` }));
  expect(screen.getByRole("status")).toHaveTextContent("Daftar penuh (maksimal 3 buku)");
  expect(screen.getByRole("button", { name: "Pinjam Sapiens" })).toBeDisabled();
  expect(within(daftar()).getAllByRole("listitem").map((li) => li.textContent)).toEqual(
    ["Laskar Pelangi Batal Laskar Pelangi", "Bumi Manusia Batal Bumi Manusia", "Clean Code Batal Clean Code"].map((t) => expect.stringContaining(t.split(" Batal")[0])),
  );
  await user.click(screen.getByRole("button", { name: "Batal Bumi Manusia" }));
  expect(screen.queryByRole("status")).toBeNull();
  expect(screen.getByRole("button", { name: "Pinjam Sapiens" })).toBeEnabled();
});
