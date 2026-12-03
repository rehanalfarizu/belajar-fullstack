// Uji otomatis. Jangan diubah. Soal ada di 01-lencana.jsx.
import { test, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Lencana } from "./01-lencana.jsx";
test("tersedia", () => {
  render(<Lencana stok={3} />);
  const l = screen.getByText("Tersedia (3)");
  expect(l.tagName).toBe("SPAN");
  expect(l).toHaveClass("lencana", "tersedia");
});
test("habis", () => {
  render(<><Lencana stok={0} /><Lencana /></>);
  const semua = screen.getAllByText("Habis");
  expect(semua).toHaveLength(2);
  for (const l of semua) expect(l).toHaveClass("lencana", "habis");
});
