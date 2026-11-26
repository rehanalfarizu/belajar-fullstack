import { test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FormMasuk from "./form-masuk.jsx";

async function isi(user, email, sandi) {
  if (email) await user.type(screen.getByLabelText("Email"), email);
  if (sandi) await user.type(screen.getByLabelText("Kata sandi"), sandi);
  await user.click(screen.getByRole("button", { name: /Masuk|Memproses/ }));
}

test("sandi tersembunyi", () => {
  render(<FormMasuk onMasuk={vi.fn()} />);
  expect(screen.getByLabelText("Kata sandi")).toHaveAttribute("type", "password");
});

test("kosong ditolak", async () => {
  const user = userEvent.setup();
  const onMasuk = vi.fn();
  render(<FormMasuk onMasuk={onMasuk} />);
  await isi(user, "", "");
  expect(screen.getByRole("alert")).toHaveTextContent("Email dan kata sandi wajib diisi");
  expect(onMasuk).not.toHaveBeenCalled();
});

test("email dirapikan, tombol nonaktif selama proses", async () => {
  const user = userEvent.setup();
  let selesai;
  const onMasuk = vi.fn(() => new Promise((s) => (selesai = s)));
  render(<FormMasuk onMasuk={onMasuk} />);
  await isi(user, "  Sari@Amikom.ac.id ", "rahasia");
  expect(onMasuk).toHaveBeenCalledWith({ email: "sari@amikom.ac.id", sandi: "rahasia" });
  expect(screen.getByRole("button", { name: "Memproses..." })).toBeDisabled();
  selesai();
  expect(await screen.findByRole("button", { name: "Masuk" })).toBeEnabled();
});

test("error dari server tampil", async () => {
  const user = userEvent.setup();
  render(<FormMasuk onMasuk={vi.fn().mockRejectedValue(new Error("Email atau password salah"))} />);
  await isi(user, "sari@amikom.ac.id", "salah");
  expect(await screen.findByRole("alert")).toHaveTextContent("Email atau password salah");
});
