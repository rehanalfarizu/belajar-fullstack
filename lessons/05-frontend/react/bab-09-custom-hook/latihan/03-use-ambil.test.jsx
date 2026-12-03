// Uji otomatis. Jangan diubah. Soal ada di 03-use-ambil.js.
import { test, expect, vi } from "vitest";
import { render, screen, within, act, renderHook } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { waitFor } from "@testing-library/react";
import { useAmbil } from "./03-use-ambil.js";
function janji() {
  let selesai, gagal;
  const p = new Promise((a, b) => ((selesai = a), (gagal = b)));
  return { p, selesai, gagal };
}
test("berhasil", async () => {
  const { result } = renderHook(() => useAmbil(async () => [1, 2], []));
  expect(result.current.memuat).toBe(true);
  await waitFor(() => expect(result.current.memuat).toBe(false));
  expect(result.current).toMatchObject({ data: [1, 2], error: null });
});
test("error dan ulangi", async () => {
  const ambil = vi.fn().mockRejectedValueOnce(new Error("Mati")).mockResolvedValueOnce("ok");
  const { result } = renderHook(() => useAmbil(ambil, []));
  await waitFor(() => expect(result.current.error).toBe("Mati"));
  act(() => result.current.ulangi());
  await waitFor(() => expect(result.current.data).toBe("ok"));
  expect(result.current.error).toBeNull();
  expect(ambil).toHaveBeenCalledTimes(2);
});
test("deps berubah, jawaban lama diabaikan", async () => {
  const satu = janji();
  const dua = janji();
  const { result, rerender } = renderHook(({ id }) => useAmbil(() => (id === 1 ? satu.p : dua.p), [id]), { initialProps: { id: 1 } });
  rerender({ id: 2 });
  await act(async () => dua.selesai("dua"));
  await act(async () => satu.selesai("satu"));
  expect(result.current.data).toBe("dua");
});
