// Uji otomatis. Jangan diubah. Soal ada di 01-langganan.jsx.
import { test, expect, vi } from "vitest";
import { render, screen, within, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Langganan from "./01-langganan.jsx";
test("alur", async () => {
  const user = userEvent.setup();
  render(<Langganan />);
  const tombol = screen.getByRole("button", { name: "Daftar" });
  expect(tombol).toBeDisabled();
  await user.type(screen.getByLabelText("Email"), "sari@amikom.ac.id");
  expect(tombol).toBeDisabled();
  await user.click(screen.getByLabelText("Saya setuju menerima email"));
  expect(tombol).toBeEnabled();
  await user.click(tombol);
  expect(screen.getByRole("status")).toHaveTextContent("Terima kasih, sari@amikom.ac.id terdaftar.");
  expect(screen.getByLabelText("Email")).toHaveValue("");
  expect(screen.getByLabelText("Saya setuju menerima email")).not.toBeChecked();
});
test("email tanpa titik", async () => {
  const user = userEvent.setup();
  render(<Langganan />);
  await user.type(screen.getByLabelText("Email"), "sari@amikom");
  await user.click(screen.getByLabelText("Saya setuju menerima email"));
  expect(screen.getByRole("button", { name: "Daftar" })).toBeDisabled();
});
