// Uji otomatis. Jangan diubah. Soal ada di 01-navigasi.jsx.
import { test, expect, vi } from "vitest";
import { render, screen, within, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { Rute } from "./01-navigasi.jsx";
const buka = (alamat) => render(<MemoryRouter initialEntries={[alamat]}><Rute /></MemoryRouter>);
const aktif = () => within(screen.getByRole("navigation", { name: "Utama" })).getAllByRole("link").filter((a) => a.getAttribute("aria-current") === "page").map((a) => a.textContent);
test("halaman dan penanda", () => {
  buka("/tentang");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Tentang kami");
  expect(aktif()).toEqual(["Tentang"]);
});
test("beranda tidak ikut aktif", () => {
  buka("/buku");
  expect(aktif()).toEqual(["Katalog"]);
});
test("404 dan kembali", async () => {
  const user = userEvent.setup();
  buka("/tidak/ada");
  expect(screen.getByRole("heading")).toHaveTextContent("Halaman tidak ditemukan");
  await user.click(screen.getByRole("link", { name: "Kembali ke beranda" }));
  expect(screen.getByRole("heading")).toHaveTextContent("Beranda");
  expect(aktif()).toEqual(["Beranda"]);
});
test("isi di dalam main", () => {
  buka("/buku");
  expect(within(screen.getByRole("main")).getByRole("heading")).toHaveTextContent("Katalog");
});
