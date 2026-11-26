// Uji otomatis. Jangan diubah. Soal ada di 02-tema.jsx.
import { test, expect, vi } from "vitest";
import { render, screen, within, act, renderHook } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PenyediaTema, TombolTema, useTema } from "./02-tema.jsx";
function Label() {
  const { tema } = useTema();
  return <p>Tema: {tema}</p>;
}
test("alih tema", async () => {
  const user = userEvent.setup();
  const { container } = render(<PenyediaTema><TombolTema /><section><Label /></section></PenyediaTema>);
  expect(container.firstChild).toHaveAttribute("data-tema", "terang");
  await user.click(screen.getByRole("button", { name: "Mode gelap" }));
  expect(screen.getByText("Tema: gelap")).toBeInTheDocument();
  expect(container.firstChild).toHaveAttribute("data-tema", "gelap");
  expect(screen.getByRole("button", { name: "Mode terang" })).toBeInTheDocument();
});
test("awal gelap", () => {
  render(<PenyediaTema awal="gelap"><Label /></PenyediaTema>);
  expect(screen.getByText("Tema: gelap")).toBeInTheDocument();
});
test("di luar penyedia", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  expect(() => renderHook(() => useTema())).toThrow("useTema harus dipakai di dalam PenyediaTema");
});
