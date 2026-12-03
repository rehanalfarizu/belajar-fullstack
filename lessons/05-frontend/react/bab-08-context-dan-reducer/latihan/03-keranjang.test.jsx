// Uji otomatis. Jangan diubah. Soal ada di 03-keranjang.jsx.
import { test, expect, vi } from "vitest";
import { render, screen, within, act, renderHook } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PenyediaKeranjang, TombolPinjam, JumlahKeranjang, DaftarKeranjang } from "./03-keranjang.jsx";
import { BUKU } from "./buku.js";
function App() {
  return (
    <PenyediaKeranjang>
      <header><JumlahKeranjang /></header>
      <main>{BUKU.slice(0, 5).map((b) => <section key={b.id}><TombolPinjam buku={b} /></section>)}</main>
      <aside><DaftarKeranjang /></aside>
    </PenyediaKeranjang>
  );
}
test("alur bersama", async () => {
  const user = userEvent.setup();
  render(<App />);
  expect(screen.getByText("Daftar pinjam (0)")).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Pinjam Laskar Pelangi" }));
  await user.click(screen.getByRole("button", { name: "Pinjam Bumi Manusia" }));
  expect(screen.getByText("Daftar pinjam (2)")).toBeInTheDocument();
  const t = screen.getByRole("button", { name: "Pinjam Laskar Pelangi" });
  expect(t).toBeDisabled();
  expect(t).toHaveTextContent("Sudah di daftar");
  await user.click(screen.getByRole("button", { name: "Pinjam Sang Pemimpi" }));
  expect(screen.getByRole("status")).toHaveTextContent("Sang Pemimpi sedang habis");
  await user.click(screen.getByRole("button", { name: "Hapus Laskar Pelangi" }));
  expect(screen.getByText("Daftar pinjam (1)")).toBeInTheDocument();
  expect(screen.queryByRole("status")).toBeNull();
  await user.click(screen.getByRole("button", { name: "Kosongkan" }));
  expect(screen.getByText("Daftar pinjam (0)")).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Kosongkan" })).toBeNull();
});
