// Uji otomatis. Jangan diubah. Soal ada di 02-ringkasan.jsx.
import { test, expect, vi } from "vitest";
import { render, screen, within, act, renderHook } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Ringkasan from "./02-ringkasan.jsx";
test("hitung dan render seperlunya", async () => {
  const user = userEvent.setup();
  const hitung = vi.fn((b) => b.length * 10);
  const catat = vi.fn();
  const onSegarkan = vi.fn();
  const buku = [1, 2, 3];
  const { rerender } = render(<Ringkasan buku={buku} hitung={hitung} catat={catat} onSegarkan={onSegarkan} />);
  expect(screen.getByText("Skor koleksi: 30")).toBeInTheDocument();
  await user.type(screen.getByLabelText("Catatan"), "rak");
  expect(hitung).toHaveBeenCalledTimes(1);
  expect(catat).toHaveBeenCalledTimes(1);
  await user.click(screen.getByRole("button", { name: "Segarkan" }));
  expect(onSegarkan).toHaveBeenCalledTimes(1);
  rerender(<Ringkasan buku={[1, 2, 3, 4]} hitung={hitung} catat={catat} onSegarkan={onSegarkan} />);
  expect(screen.getByText("Skor koleksi: 40")).toBeInTheDocument();
  expect(hitung).toHaveBeenCalledTimes(2);
});
