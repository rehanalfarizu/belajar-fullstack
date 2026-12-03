import { test, expect, vi, beforeEach, afterEach } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { siapkanApi, buka, BUKU, galat } from "./bantu.jsx";

afterEach(() => vi.restoreAllMocks());
const alamat = () => screen.getByLabelText("alamat").textContent;

test("memuat lalu tabel", async () => {
  const api = siapkanApi();
  buka("/");
  expect(screen.getByRole("status")).toHaveTextContent("Memuat katalog...");
  const tabel = await screen.findByRole("table", { name: "3 buku" });
  const baris = within(tabel).getAllByRole("row").slice(1);
  expect(baris.map((b) => within(b).getAllByRole("cell")[0].textContent)).toEqual(BUKU.map((b) => b.judul));
  expect(within(baris[1]).getByText("Habis")).toBeInTheDocument();
  expect(within(baris[0]).getByRole("link", { name: "Laskar Pelangi" })).toHaveAttribute("href", "/buku/1");
  expect(api.daftarBuku).toHaveBeenCalledWith({ cari: "", kategori: "", halaman: 1, per: 10 });
});

test("cari dan kategori lewat alamat", async () => {
  const user = userEvent.setup();
  const api = siapkanApi();
  buka("/");
  await screen.findByRole("table");
  await user.type(screen.getByLabelText("Cari judul atau penulis"), "andrea");
  await user.click(screen.getByRole("button", { name: "Cari" }));
  expect(alamat()).toBe("/?cari=andrea");
  await user.selectOptions(screen.getByLabelText("Kategori"), "fiksi");
  expect(alamat()).toBe("/?cari=andrea&kategori=fiksi");
  expect(api.daftarBuku).toHaveBeenLastCalledWith({ cari: "andrea", kategori: "fiksi", halaman: 1, per: 10 });
});

test("membuka alamat dengan filter", async () => {
  const api = siapkanApi();
  buka("/?kategori=teknologi&halaman=2");
  await screen.findByRole("table");
  expect(api.daftarBuku).toHaveBeenCalledWith({ cari: "", kategori: "teknologi", halaman: 2, per: 10 });
  expect(screen.getByLabelText("Kategori")).toHaveValue("teknologi");
});

test("halaman berikutnya", async () => {
  const user = userEvent.setup();
  const api = siapkanApi();
  api.daftarBuku.mockResolvedValue({ data: BUKU, halaman: 1, per: 10, total: 12 });
  buka("/");
  await screen.findByText("Halaman 1 dari 2");
  expect(screen.getByRole("button", { name: "Sebelumnya" })).toBeDisabled();
  await user.click(screen.getByRole("button", { name: "Berikutnya" }));
  expect(alamat()).toBe("/?halaman=2");
  expect(await screen.findByText("Halaman 2 dari 2")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Berikutnya" })).toBeDisabled();
});

test("kosong", async () => {
  const api = siapkanApi();
  api.daftarBuku.mockResolvedValue({ data: [], halaman: 1, per: 10, total: 0 });
  buka("/");
  expect(await screen.findByText("Tidak ada buku yang cocok.")).toBeInTheDocument();
});

test("error dan coba lagi", async () => {
  const user = userEvent.setup();
  const api = siapkanApi();
  api.daftarBuku.mockRejectedValueOnce(galat(500, "Server tidak bisa dihubungi"));
  buka("/");
  expect(await screen.findByRole("alert")).toHaveTextContent("Gagal memuat: Server tidak bisa dihubungi");
  await user.click(screen.getByRole("button", { name: "Coba lagi" }));
  expect(await screen.findByRole("table")).toBeInTheDocument();
});
