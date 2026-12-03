import { test, expect, vi, beforeEach, afterEach } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { siapkanApi, buka, SARI, DEWI, galat } from "./bantu.jsx";

afterEach(() => vi.restoreAllMocks());
const alamat = () => screen.getByLabelText("alamat").textContent;
const nav = () => screen.getByRole("navigation", { name: "Utama" });

test("sesi dipulihkan saat aplikasi dibuka", async () => {
  siapkanApi(DEWI);
  buka("/");
  expect(await screen.findByText(/Halo, Dewi Anggraini/)).toBeInTheDocument();
  expect(within(nav()).getByRole("link", { name: "Laporan" })).toBeInTheDocument();
});

test("masuk berhasil lalu kembali ke katalog", async () => {
  const user = userEvent.setup();
  const api = siapkanApi();
  buka("/masuk");
  await user.type(screen.getByLabelText("Email"), "sari@perpus.test");
  await user.type(screen.getByLabelText("Kata sandi"), "sari12345");
  api.saya.mockResolvedValue(SARI);
  await user.click(screen.getByRole("button", { name: "Masuk" }));
  expect(api.masuk).toHaveBeenCalledWith("sari@perpus.test", "sari12345");
  expect(await screen.findByText(/Halo, Sari Wulandari/)).toBeInTheDocument();
  expect(alamat()).toBe("/");
  expect(within(nav()).getByRole("link", { name: "Pinjaman" })).toBeInTheDocument();
  expect(within(nav()).queryByRole("link", { name: "Laporan" })).toBeNull();
});

test("masuk gagal", async () => {
  const user = userEvent.setup();
  const api = siapkanApi();
  api.masuk.mockRejectedValue(galat(401, "Email atau password salah"));
  buka("/masuk");
  await user.type(screen.getByLabelText("Email"), "sari@perpus.test");
  await user.type(screen.getByLabelText("Kata sandi"), "salah");
  await user.click(screen.getByRole("button", { name: "Masuk" }));
  expect(await screen.findByRole("alert")).toHaveTextContent("Email atau password salah");
  expect(alamat()).toBe("/masuk");
});

test("halaman yang butuh login mengarahkan ke /masuk, lalu kembali", async () => {
  const user = userEvent.setup();
  const api = siapkanApi();
  buka("/pinjaman");
  expect(await screen.findByRole("heading", { name: "Masuk" })).toBeInTheDocument();
  expect(alamat()).toBe("/masuk");
  await user.type(screen.getByLabelText("Email"), "sari@perpus.test");
  await user.type(screen.getByLabelText("Kata sandi"), "sari12345");
  api.saya.mockResolvedValue(SARI);
  await user.click(screen.getByRole("button", { name: "Masuk" }));
  expect(await screen.findByRole("heading", { name: "Pinjaman saya" })).toBeInTheDocument();
  expect(alamat()).toBe("/pinjaman");
});

test("keluar", async () => {
  const user = userEvent.setup();
  const api = siapkanApi(SARI);
  buka("/");
  await user.click(await screen.findByRole("button", { name: "Keluar" }));
  expect(api.keluar).toHaveBeenCalled();
  expect(await screen.findByRole("link", { name: "Masuk" })).toBeInTheDocument();
});
