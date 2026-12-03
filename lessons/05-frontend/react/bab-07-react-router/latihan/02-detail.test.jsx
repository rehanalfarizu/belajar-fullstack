// Uji otomatis. Jangan diubah. Soal ada di 02-detail.jsx.
import { test, expect, vi } from "vitest";
import { render, screen, within, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { Rute } from "./02-detail.jsx";
const buka = (alamat) => render(<MemoryRouter initialEntries={[alamat]}><Rute /></MemoryRouter>);
test("katalog ke detail dan kembali", async () => {
  const user = userEvent.setup();
  buka("/buku");
  expect(screen.getAllByRole("link")).toHaveLength(12);
  await user.click(screen.getByRole("link", { name: "Clean Code" }));
  expect(screen.getByRole("heading")).toHaveTextContent("Clean Code");
  expect(screen.getByText("Robert C. Martin · 2008")).toBeInTheDocument();
  expect(document.title).toBe("Clean Code · Perpustakaan");
  await user.click(screen.getByRole("link", { name: "← Katalog" }));
  expect(screen.getByRole("heading")).toHaveTextContent("Katalog");
});
test("tidak ditemukan", () => {
  for (const id of ["99", "abc"]) {
    const { unmount } = buka(`/buku/${id}`);
    expect(screen.getByRole("heading")).toHaveTextContent("Buku tidak ditemukan");
    expect(screen.getByRole("link", { name: "← Katalog" })).toBeInTheDocument();
    unmount();
  }
});
