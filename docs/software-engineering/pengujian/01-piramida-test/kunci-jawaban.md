# Kunci Jawaban: Testing

Contoh unit, komponen (Testing Library + MSW), API (supertest), dan E2E (Playwright Test) di teori
semuanya lolos saat dijalankan. Percobaan `getBy` dengan API yang diperlambat juga sudah dijalankan.

---

## Soal 1

a. Unit · b. Integrasi · c. E2E · d. Komponen (integrasi kecil di frontend)

## Soal 2

```js
import { describe, it, expect } from "vitest";
import { statusPinjaman } from "../src/status.js";

describe("statusPinjaman", () => {
  it("aman kalau jatuh tempo masih nanti", () => {
    expect(statusPinjaman(new Date("2026-12-10"), new Date("2026-12-05"))).toBe("aman");
  });
  it("hari-ini kalau jatuh tempo hari ini", () => {
    expect(statusPinjaman(new Date("2026-12-10"), new Date("2026-12-10"))).toBe("hari-ini");
  });
  it("terlambat kalau sudah lewat", () => {
    expect(statusPinjaman(new Date("2026-12-10"), new Date("2026-12-11"))).toBe("terlambat");
  });
  it("jam berbeda di hari yang sama tetap hari-ini", () => {
    expect(statusPinjaman(new Date("2026-12-10T00:00"), new Date("2026-12-10T23:59"))).toBe("hari-ini");
  });
});
```

Tanggal dikirim sebagai parameter (bukan `new Date()` di dalam fungsi), sehingga hasilnya bisa diuji
dengan pasti.

## Soal 3

1. `getByRole("button", { name: "Simpan" })`: sesuai cara pengguna dan pembaca layar mengenali
   tombol, dan ikut memeriksa aksesibilitas.
2. `getByText("Simpan")`: teks yang terlihat, tapi tidak memastikan itu tombol.
3. `getByTestId("tombol-simpan")`: stabil, tapi tidak mencerminkan apa yang dilihat pengguna.
4. `container.querySelector(".btn-primary")`: bergantung pada class CSS, mudah rusak saat tampilan
   diubah, dan tidak ada hubungannya dengan perilaku.

## Soal 4

Ulasan muncul setelah request async. `getByText` memeriksa sekali saat itu juga. Di laptop, API
tiruan menjawab sangat cepat sehingga kebetulan lolos, tapi di CI yang lebih lambat, ulasan belum
muncul saat diperiksa. Dalam percobaan, menambah jeda 100 ms pada API tiruan langsung membuat `getBy`
gagal.

```jsx
expect(await screen.findByText("Buku yang bagus!")).toBeInTheDocument();
```

## Soal 5

- Test gagal kalau server mati atau internet bermasalah, walaupun kodemu benar.
- Data production berubah, sehingga hasil test tidak bisa dipastikan.
- Lambat, dan berisiko mengubah atau membebani data sungguhan.

Pengganti: MSW untuk meniru jawaban API.

## Soal 6

Dengan MSW, timpa handler hanya untuk test itu:

```js
server.use(http.get("http://localhost/api/buku", () => new HttpResponse(null, { status: 500 })));
```

`afterEach(() => server.resetHandlers())` mengembalikan handler normal untuk test berikutnya.

## Soal 7

**Tidak berguna.** Coverage hanya mengukur baris mana yang dijalankan, bukan apakah hasilnya benar.
Test tanpa `expect` tidak akan gagal walaupun fungsinya salah total, sehingga memberi rasa aman palsu.
Yang penting adalah test memeriksa perilaku penting dan kasus tepi. Coverage dipakai untuk menemukan
bagian yang belum diuji sama sekali.

## Soal 8

1. Tulis test yang mereproduksi bug: terlambat 1 hari harus didenda 1.000. Jalankan, pastikan
   **gagal**.
2. Perbaiki kodenya (kemungkinan perbandingan `>` yang seharusnya `>=`, atau pembulatan hari).
3. Jalankan test lagi sampai lolos, dan jalankan semua test lain untuk memastikan tidak ada yang
   rusak.
4. Commit perbaikan bersama test-nya. Kalau bug ini muncul lagi, test akan langsung gagal.
