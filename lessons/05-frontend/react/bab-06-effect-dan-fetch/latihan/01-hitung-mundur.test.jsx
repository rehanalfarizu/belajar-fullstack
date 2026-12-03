// Uji otomatis. Jangan diubah. Soal ada di 01-hitung-mundur.jsx.
import { test, expect, vi } from "vitest";
import { render, screen, within, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HitungMundur from "./01-hitung-mundur.jsx";
test("berkurang dan berhenti", () => {
  vi.useFakeTimers();
  const set = vi.spyOn(globalThis, "setInterval");
  const hapus = vi.spyOn(globalThis, "clearInterval");
  const { unmount } = render(<HitungMundur detik={3} />);
  expect(screen.getByText("Sisa waktu: 3 detik")).toBeInTheDocument();
  act(() => vi.advanceTimersByTime(1000));
  expect(screen.getByText("Sisa waktu: 2 detik")).toBeInTheDocument();
  act(() => vi.advanceTimersByTime(2000));
  expect(screen.getByText("Waktu habis")).toBeInTheDocument();
  act(() => vi.advanceTimersByTime(5000));
  expect(screen.getByText("Waktu habis")).toBeInTheDocument();
  expect(set).toHaveBeenCalled();
  expect(hapus).toHaveBeenCalled();
  unmount();
  expect(vi.getTimerCount()).toBe(0);
  vi.useRealTimers();
});
test("dihentikan saat hilang", () => {
  vi.useFakeTimers();
  const { unmount } = render(<HitungMundur detik={30} />);
  unmount();
  expect(vi.getTimerCount()).toBe(0);
  vi.useRealTimers();
});
