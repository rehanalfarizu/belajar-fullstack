// Uji otomatis. Jangan diubah. Soal ada di 01-komentar.jsx.
import { test, expect, vi } from "vitest";
import { render, screen, within, act, renderHook } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Komentar from "./01-komentar.jsx";
test("teks html tidak dijalankan", () => {
  const { container } = render(<Komentar nama="Budi" teks={'<img src=x onerror="alert(1)">Halo'} />);
  expect(container.querySelector("img")).toBeNull();
  expect(screen.getByText('<img src=x onerror="alert(1)">Halo')).toBeInTheDocument();
  expect(screen.queryByRole("link")).toBeNull();
});
test("tautan aman", () => {
  render(<Komentar nama="Sari" teks="Hai" situs="HTTPS://sari.dev" />);
  const a = screen.getByRole("link", { name: "Situs Sari" });
  expect(a).toHaveAttribute("href", "HTTPS://sari.dev");
  expect(a).toHaveAttribute("rel", "noopener noreferrer");
  expect(a).toHaveAttribute("target", "_blank");
});
test("tautan berbahaya ditolak", () => {
  for (const situs of ["javascript:alert(1)", " javascript:alert(1)", "JavaScript:alert(1)", "data:text/html,x", "//evil.com"]) {
    const { unmount } = render(<Komentar nama="X" teks="t" situs={situs} />);
    expect(screen.queryByRole("link")).toBeNull();
    unmount();
  }
});
