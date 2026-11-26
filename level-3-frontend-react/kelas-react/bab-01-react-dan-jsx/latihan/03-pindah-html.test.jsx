// Uji otomatis. Jangan diubah. Soal ada di 03-pindah-html.jsx.
import { test, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FormPinjam from "./03-pindah-html.jsx";
test("struktur tetap", () => {
  const { container } = render(<FormPinjam />);
  expect(screen.getByRole("heading", { name: "Form Pinjam" })).toHaveClass("judul");
  expect(screen.getByLabelText("NIM")).toBeRequired();
  expect(screen.getByLabelText("Tanggal ambil")).toHaveAttribute("type", "date");
  expect(screen.getByAltText("Ikon kalender")).toHaveAttribute("width", "24");
  const p = screen.getByText("Maksimal 3 buku.");
  expect([p.style.color, p.style.fontSize]).toEqual(["darkred", "14px"]);
  expect(screen.getByRole("button", { name: "Ajukan" })).toHaveAttribute("type", "submit");
  expect(container.innerHTML).not.toContain("tombol kirim");
});
