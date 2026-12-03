// Uji otomatis. Jangan diubah. Soal ada di 03-pencarian.jsx.
import { test, expect, vi, afterEach } from "vitest";
import { render, screen, within, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Pencarian from "./03-pencarian.jsx";
afterEach(() => vi.useRealTimers());
test("debounce, batal, dan hasil", async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  const sinyal = [];
  const cari = vi.fn((kata, { signal }) => {
    sinyal.push(signal);
    return new Promise((selesai) => setTimeout(() => selesai([{ id: 1, judul: kata.toUpperCase() }]), kata === "sa" ? 1000 : 100));
  });
  render(<Pencarian cari={cari} />);
  await user.type(screen.getByLabelText("Cari judul"), "sa");
  expect(cari).not.toHaveBeenCalled();
  await act(async () => vi.advanceTimersByTime(300));
  expect(cari).toHaveBeenCalledTimes(1);
  expect(cari).toHaveBeenLastCalledWith("sa", expect.anything());
  expect(screen.getByText("Mencari...")).toBeInTheDocument();
  await user.type(screen.getByLabelText("Cari judul"), "p");
  await act(async () => vi.advanceTimersByTime(300));
  expect(sinyal[0].aborted).toBe(true);
  await act(async () => vi.advanceTimersByTime(1000));
  expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(["SAP"]);
  vi.useRealTimers();
});
test("kosong dan tidak ada hasil", async () => {
  const user = userEvent.setup();
  const cari = vi.fn(async () => []);
  render(<Pencarian cari={cari} />);
  await user.type(screen.getByLabelText("Cari judul"), "   ");
  await new Promise((s) => setTimeout(s, 350));
  expect(cari).not.toHaveBeenCalled();
  await user.type(screen.getByLabelText("Cari judul"), "zz");
  expect(await screen.findByText('Tidak ada hasil untuk "zz"')).toBeInTheDocument();
});
