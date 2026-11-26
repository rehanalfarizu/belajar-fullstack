// Uji otomatis. Jangan diubah. Soal ada di 03-kelompok.jsx.
import { test, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Kelompok from "./03-kelompok.jsx";
test("kelompok", () => {
  const { container } = render(<Kelompok />);
  const sec = container.querySelectorAll("section");
  expect(sec).toHaveLength(3);
  expect([...sec].map((s) => within(s).getByRole("heading").textContent)).toEqual(["fiksi (6)", "nonfiksi (3)", "teknologi (3)"]);
  expect(within(sec[2]).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Basis Data (habis)", "Clean Code (sisa 1)", "Eloquent JavaScript"]);
  expect(container.textContent).not.toMatch(/Eloquent JavaScript0|JavaScript 0/);
});
test("urut terbaru", async () => {
  const user = userEvent.setup();
  const { container } = render(<Kelompok />);
  await user.selectOptions(screen.getByLabelText("Urutkan"), "tahun");
  const sec = container.querySelectorAll("section");
  expect(within(sec[1]).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Atomic Habits", "Filosofi Teras", "Sapiens"]);
  expect(within(sec[0]).getAllByRole("listitem")[0]).toHaveTextContent("Negeri 5 Menara (habis)");
});
