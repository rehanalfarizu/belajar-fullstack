// Uji otomatis. Jangan diubah. Soal ada di 03-filter-url.jsx.
import { test, expect, vi } from "vitest";
import { render, screen, within, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route, useLocation, useNavigate } from "react-router";
import { Katalog } from "./03-filter-url.jsx";
function Alamat() {
  const l = useLocation();
  const nav = useNavigate();
  return (<><output aria-label="alamat">{l.pathname + l.search}</output><button onClick={() => nav(-1)}>Back</button></>);
}
const buka = (alamat) => render(<MemoryRouter initialEntries={[alamat]}><Routes><Route path="/buku" element={<><Katalog /><Alamat /></>} /></Routes></MemoryRouter>);
const alamat = () => screen.getByLabelText("alamat").textContent;
test("langsung dari alamat", () => {
  buka("/buku?cari=andrea");
  expect(screen.getByLabelText("Cari")).toHaveValue("andrea");
  expect(screen.getByText("2 buku")).toBeInTheDocument();
});
test("mengubah alamat dan back", async () => {
  const user = userEvent.setup();
  buka("/buku");
  expect(screen.queryByRole("button", { name: "Hapus filter" })).toBeNull();
  await user.selectOptions(screen.getByLabelText("Kategori"), "teknologi");
  expect(alamat()).toBe("/buku?kategori=teknologi");
  expect(screen.getByText("3 buku")).toBeInTheDocument();
  await user.type(screen.getByLabelText("Cari"), "c");
  expect(alamat()).toBe("/buku?kategori=teknologi&cari=c");
  await user.click(screen.getByRole("button", { name: "Back" }));
  expect(alamat()).toBe("/buku?kategori=teknologi");
  expect(screen.getByLabelText("Cari")).toHaveValue("");
  await user.click(screen.getByRole("button", { name: "Hapus filter" }));
  expect(alamat()).toBe("/buku");
  expect(screen.getByText("12 buku")).toBeInTheDocument();
});
