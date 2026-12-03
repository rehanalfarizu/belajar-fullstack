import { test, expect, vi, afterEach } from "vitest";
import * as api from "../src/api.js";

function siapkanFetch(status, data) {
  const f = vi.fn(async () => new Response(data === undefined ? null : JSON.stringify(data), { status, headers: { "content-type": "application/json" } }));
  vi.stubGlobal("fetch", f);
  return f;
}
afterEach(() => vi.unstubAllGlobals());

test("GET dengan query, hanya parameter yang terisi", async () => {
  const f = siapkanFetch(200, { data: [], total: 0 });
  expect(await api.daftarBuku({ cari: "pram", kategori: "", halaman: 2 })).toEqual({ data: [], total: 0 });
  expect(f.mock.calls[0][0]).toBe("/api/buku?cari=pram&halaman=2");
  await api.daftarBuku();
  expect(f.mock.calls[1][0]).toBe("/api/buku");
});

test("POST mengirim JSON", async () => {
  const f = siapkanFetch(200, { id: 2 });
  await api.masuk("sari@perpus.test", "sari12345");
  const [alamat, opsi] = f.mock.calls[0];
  expect(alamat).toBe("/api/auth/login");
  expect(opsi.method).toBe("POST");
  expect(new Headers(opsi.headers).get("content-type")).toBe("application/json");
  expect(JSON.parse(opsi.body)).toEqual({ email: "sari@perpus.test", password: "sari12345" });
});

test("alamat setiap fungsi", async () => {
  const f = siapkanFetch(200, {});
  await api.detailBuku(7);
  await api.saya();
  await api.pinjam({ bukuId: 7 });
  await api.daftarPeminjaman("terlambat");
  await api.daftarPeminjaman("");
  await api.kembalikan(2);
  await api.ringkasan();
  expect(f.mock.calls.map(([a, o]) => `${o?.method ?? "GET"} ${a}`)).toEqual([
    "GET /api/buku/7",
    "GET /api/auth/saya",
    "POST /api/peminjaman",
    "GET /api/peminjaman?status=terlambat",
    "GET /api/peminjaman",
    "POST /api/peminjaman/2/kembali",
    "GET /api/laporan/ringkasan",
  ]);
});

test("204 menjadi null", async () => {
  siapkanFetch(204);
  expect(await api.keluar()).toBeNull();
});

test("error membawa pesan server dan status", async () => {
  siapkanFetch(409, { error: "Stok habis" });
  await expect(api.pinjam({ bukuId: 2 })).rejects.toMatchObject({ message: "Stok habis", status: 409 });
});
