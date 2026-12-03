// Uji otomatis. Jangan diubah. Soal ada di 02-suka.jsx.
import { test, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Suka from "./02-suka.jsx";
test("suka dan batal", async () => {
  const user = userEvent.setup();
  render(<Suka />);
  const t = screen.getByRole("button", { name: "Suka" });
  expect(t).toHaveAttribute("aria-pressed", "false");
  await user.click(t);
  expect(t).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByText("13 orang menyukai")).toBeInTheDocument();
  await user.click(t);
  expect(t).toHaveAttribute("aria-pressed", "false");
  expect(screen.getByText("12 orang menyukai")).toBeInTheDocument();
});
test("tiga kali dalam satu klik", async () => {
  const user = userEvent.setup();
  render(<Suka jumlahAwal={5} />);
  await user.click(screen.getByRole("button", { name: "Suka 3x (uji)" }));
  expect(screen.getByRole("button", { name: "Suka" })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByText("6 orang menyukai")).toBeInTheDocument();
});
