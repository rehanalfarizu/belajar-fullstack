// Uji otomatis. Jangan diubah. Soal ada di 02-use-debounce.js.
import { test, expect, vi } from "vitest";
import { render, screen, within, act, renderHook } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useDebounce } from "./02-use-debounce.js";
test("menunggu jeda", () => {
  vi.useFakeTimers();
  const { result, rerender } = renderHook(({ v }) => useDebounce(v, 300), { initialProps: { v: "a" } });
  expect(result.current).toBe("a");
  rerender({ v: "ab" });
  act(() => vi.advanceTimersByTime(200));
  rerender({ v: "abc" });
  act(() => vi.advanceTimersByTime(200));
  expect(result.current).toBe("a");
  act(() => vi.advanceTimersByTime(100));
  expect(result.current).toBe("abc");
  vi.useRealTimers();
});
