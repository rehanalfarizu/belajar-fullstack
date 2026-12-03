import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Penghitung from "./penghitung.jsx";

const tombol = (nama) => screen.getByRole("button", { name: nama });

test("awal dari props", () => {
  render(<Penghitung awal={2} />);
  expect(screen.getByText("Jumlah: 2")).toBeInTheDocument();
});

test("tambah satu", async () => {
  const user = userEvent.setup();
  render(<Penghitung />);
  await user.click(tombol("Tambah"));
  expect(screen.getByText("Jumlah: 1")).toBeInTheDocument();
});

test("kurang nonaktif tepat di 0", async () => {
  const user = userEvent.setup();
  render(<Penghitung awal={1} />);
  expect(tombol("Kurang")).toBeEnabled();
  await user.click(tombol("Kurang"));
  expect(screen.getByText("Jumlah: 0")).toBeInTheDocument();
  expect(tombol("Kurang")).toBeDisabled();
});

test("tambah nonaktif tepat di maks", async () => {
  const user = userEvent.setup();
  render(<Penghitung awal={2} maks={3} />);
  expect(tombol("Tambah")).toBeEnabled();
  await user.click(tombol("Tambah"));
  expect(tombol("Tambah")).toBeDisabled();
});

test("atur ulang ke awal", async () => {
  const user = userEvent.setup();
  render(<Penghitung awal={2} />);
  await user.click(tombol("Tambah"));
  await user.click(tombol("Atur ulang"));
  expect(screen.getByText("Jumlah: 2")).toBeInTheDocument();
});
