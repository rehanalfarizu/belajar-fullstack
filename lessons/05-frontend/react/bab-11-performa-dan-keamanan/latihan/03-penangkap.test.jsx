// Uji otomatis. Jangan diubah. Soal ada di 03-penangkap.jsx.
import { test, expect, vi } from "vitest";
import { render, screen, within, act, renderHook } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import Dasbor, { PenangkapError } from "./03-penangkap.jsx";
let meledak = true;
function Rapuh() {
  if (meledak) throw new Error("bom");
  return <p>Aman sekarang</p>;
}
test("menangkap dan coba lagi", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  const user = userEvent.setup();
  meledak = true;
  render(<><p>Navbar tetap ada</p><PenangkapError><Rapuh /></PenangkapError></>);
  expect(screen.getByRole("alert")).toHaveTextContent("Bagian ini gagal dimuat.");
  expect(screen.getByText("Navbar tetap ada")).toBeInTheDocument();
  meledak = false;
  await user.click(screen.getByRole("button", { name: "Coba lagi" }));
  expect(screen.getByText("Aman sekarang")).toBeInTheDocument();
});
test("cadangan khusus", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  meledak = true;
  render(<PenangkapError cadangan={<p>Maaf, grafik tidak tersedia</p>}><Rapuh /></PenangkapError>);
  expect(screen.getByText("Maaf, grafik tidak tersedia")).toBeInTheDocument();
});
test("lazy setelah klik", async () => {
  const user = userEvent.setup();
  render(<Dasbor />);
  expect(screen.queryByText("Laporan bulan ini")).toBeNull();
  await user.click(screen.getByRole("button", { name: "Buka laporan" }));
  expect(await screen.findByRole("heading", { name: "Laporan bulan ini" })).toBeInTheDocument();
});
