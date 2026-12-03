// Uji otomatis. Jangan diubah. Soal ada di 01-use-alih.js.
import { test, expect, vi } from "vitest";
import { render, screen, within, act, renderHook } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useAlih } from "./01-use-alih.js";
test("alih", () => {
  const { result } = renderHook(() => useAlih());
  expect(result.current[0]).toBe(false);
  act(() => result.current[1]());
  expect(result.current[0]).toBe(true);
  act(() => {
    result.current[1]();
    result.current[1]();
  });
  expect(result.current[0]).toBe(true);
  act(() => result.current[2](false));
  expect(result.current[0]).toBe(false);
});
test("awal true", () => {
  const { result } = renderHook(() => useAlih(true));
  expect(result.current[0]).toBe(true);
});
