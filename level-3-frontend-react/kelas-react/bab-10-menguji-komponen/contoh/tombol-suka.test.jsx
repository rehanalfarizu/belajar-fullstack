import { test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TombolSuka from "./tombol-suka.jsx";

test("awalnya belum disukai", () => {
  render(<TombolSuka />);
  expect(screen.getByRole("button", { name: "Suka" })).toHaveAttribute("aria-pressed", "false");
});

test("klik mengubah tampilan dan memberi tahu induk", async () => {
  const user = userEvent.setup();
  const onUbah = vi.fn();
  render(<TombolSuka onUbah={onUbah} />);

  await user.click(screen.getByRole("button", { name: "Suka" }));

  expect(screen.getByRole("button", { name: "Disukai" })).toHaveAttribute("aria-pressed", "true");
  expect(onUbah).toHaveBeenCalledWith(true);
});
