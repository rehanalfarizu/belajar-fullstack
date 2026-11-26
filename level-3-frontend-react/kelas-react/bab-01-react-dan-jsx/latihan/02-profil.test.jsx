// Uji otomatis. Jangan diubah. Soal ada di 02-profil.jsx.
import { test, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Profil from "./02-profil.jsx";
test("profil", () => {
  render(<Profil />);
  expect(screen.getByRole("heading")).toHaveTextContent("REHAN ALFARIZI");
  for (const t of ["Semester 7 · Informatika", "Lulus tahun 2027", "Status: aktif", "Keahlian: HTML, CSS, JavaScript"]) {
    expect(screen.getByText(t)).toBeInTheDocument();
  }
});
