# Testing: Unit, Komponen, Integrasi, dan End-to-End

> Waktu baca: 30 menit. Prasyarat: [prinsip software engineering](../../../../level-0-dasar-engineering/materi-teori/01-fondasi-engineering/02-prinsip-software-engineering/teori.md)
> (test pertama dengan `node:test`) dan teori React. Semua contoh dijalankan: Vitest 5 dengan
> Testing Library dan MSW, supertest untuk API, dan Playwright Test 1.63.

## Kenapa ini penting

Di level sebelumnya kamu menguji dengan membuka browser dan mengklik. Itu masih perlu, tapi tidak
cukup: aplikasi yang tumbuh punya puluhan alur, dan mengklik semuanya setiap ada perubahan tidak
mungkin. Test otomatis memeriksa semuanya dalam hitungan detik, setiap kali kode berubah. Di banyak
lowongan, "bisa menulis test" adalah pembeda antara pemula dan yang siap bekerja di tim.

## Analogi: pemeriksaan mobil

- **Unit test**: memeriksa satu komponen di meja, misalnya lampu sein menyala atau tidak.
- **Integration test**: memasang beberapa komponen dan memeriksa apakah bekerja bersama: sein
  menyala saat tuas ditarik.
- **End-to-end (E2E)**: test drive di jalan, dari menyalakan mesin sampai parkir.

Test drive paling meyakinkan, tapi paling lama dan mahal. Pemeriksaan di meja cepat dan murah. Karena
itu jumlahnya disusun seperti piramida: banyak unit, sedang integrasi, sedikit E2E.

```
        /  E2E  \          sedikit: alur terpenting (login, checkout)
       / integrasi \       sedang: API + database, komponen + API tiruan
      /    unit     \      banyak: fungsi dan aturan bisnis
```

## 1. Unit test: aturan bisnis

```js
// src/denda.js
export function hitungDenda(hariTerlambat, { perHari = 1000, maksimal = 50000 } = {}) {
  if (!Number.isInteger(hariTerlambat) || hariTerlambat < 0) {
    throw new Error("Hari terlambat tidak valid");
  }
  return Math.min(hariTerlambat * perHari, maksimal);
}
```

```js
// tests/denda.test.js
import { describe, it, expect } from "vitest";
import { hitungDenda } from "../src/denda.js";

describe("hitungDenda", () => {
  it("tidak terlambat berarti tanpa denda", () => {
    expect(hitungDenda(0)).toBe(0);
  });
  it("terlambat 3 hari didenda 3000", () => {
    expect(hitungDenda(3)).toBe(3000);
  });
  it("tidak melebihi batas maksimal", () => {
    expect(hitungDenda(365)).toBe(50000);
  });
  it("menolak hari negatif", () => {
    expect(() => hitungDenda(-1)).toThrow("Hari terlambat tidak valid");
  });
});
```

Sintaks `describe`, `it`, dan `expect` sama di **Jest** (dipakai di soal praktikum) dan **Vitest**.
Pola setiap test: siapkan → jalankan → periksa (*Arrange, Act, Assert*). Uji juga kasus tepi
(0, batas maksimal, input salah), bukan hanya kasus normal.

## 2. Test komponen: uji seperti pengguna

Testing Library mendorong kamu menguji apa yang **dilihat dan dilakukan pengguna**, bukan isi
internal komponen.

```jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CariBuku from "../src/CariBuku.jsx";

it("menolak kata kunci terlalu pendek", async () => {
  const user = userEvent.setup();
  render(<CariBuku />);
  await user.type(screen.getByLabelText("Judul"), "bu");
  await user.click(screen.getByRole("button", { name: "Cari" }));
  expect(screen.getByRole("status")).toHaveTextContent("Minimal 3 huruf");
});
```

Cara mencari elemen, dari yang paling disarankan:

1. `getByRole("button", { name: "Cari" })`: cara pembaca layar melihat halaman.
2. `getByLabelText("Judul")`: isian form lewat label-nya.
3. `getByText(...)`: teks yang terlihat.
4. `getByTestId(...)`: jalan terakhir.

Bonus: kalau komponen sulit dicari dengan `getByRole` atau `getByLabelText`, kemungkinan
aksesibilitasnya juga bermasalah.

### `getBy` atau `findBy`?

- `getBy...` memeriksa **sekarang juga**, dan error kalau tidak ada.
- `findBy...` **menunggu** sampai muncul (atau batas waktu habis). Pakai untuk apa pun yang muncul
  setelah proses async.

Percobaan: hasil pencarian muncul setelah API tiruan menjawab dengan jeda 100 ms. Dengan `getByText`,
test gagal (`Unable to find an element with the text: Bumi Manusia`). Dengan `findByText`, lolos.
Tanpa jeda, `getByText` kebetulan lolos, dan itulah bahayanya: test seperti itu bisa tiba-tiba gagal
(*flaky*) saat kondisi sedikit berubah.

## 3. API tiruan dengan MSW

Test komponen tidak boleh bergantung pada server sungguhan (bisa mati, lambat, atau datanya berubah).
**MSW** (*Mock Service Worker*) mencegat request dan menjawab dengan data tiruan:

```jsx
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

const server = setupServer(
  http.get("http://localhost/api/buku", () =>
    HttpResponse.json([{ id: 1, judul: "Bumi Manusia" }]),
  ),
);
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

it("menampilkan pesan saat server error", async () => {
  server.use(http.get("http://localhost/api/buku", () => new HttpResponse(null, { status: 500 })));
  const user = userEvent.setup();
  render(<CariBuku />);
  await user.type(screen.getByLabelText("Judul"), "bumi");
  await user.click(screen.getByRole("button", { name: "Cari" }));
  expect(await screen.findByText("Gagal memuat, coba lagi")).toBeInTheDocument();
});
```

Kelebihannya: komponen tetap memakai `fetch` seperti biasa (tidak ada kode khusus test), dan kamu
bisa menguji keadaan yang sulit dibuat dengan server asli, seperti error 500 atau data kosong.

## 4. Integration test untuk API

```js
import request from "supertest";
import { buatApp } from "../src/app.js";

it("menolak bintang di luar 1-5", async () => {
  const res = await request(buatApp()).post("/api/ulasan").send({ bukuId: 3, bintang: 9 });
  expect(res.status).toBe(422);
  expect(res.body.error.detail).toHaveProperty("bintang");
});
```

`supertest` mengirim request ke aplikasi Express tanpa perlu menjalankan server di port tertentu.
Supaya mudah diuji, ekspor fungsi yang **membuat** app (`buatApp()`), dan panggil `app.listen()` di
file lain. Untuk test yang melibatkan database, pakai database khusus test yang dikosongkan sebelum
setiap test. (Di Laravel, padanannya adalah feature test dengan `$this->postJson(...)`.)

## 5. End-to-end dengan Playwright

```js
import { test, expect } from "@playwright/test";

test("login berhasil membuka dashboard", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Email").fill("sari@kampus.ac.id");
  await page.getByLabel("Password").fill("Rahasia123");
  await page.getByRole("button", { name: "Masuk" }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole("heading", { name: "Halo, Sari" })).toBeVisible();
});
```

Playwright membuka browser sungguhan dan menjalankan alur seperti pengguna. `expect(...)` pada
Playwright otomatis menunggu sampai kondisinya terpenuhi. Dalam percobaan, dua test (login berhasil
dan password salah) lolos dalam sekitar 1,3 detik.

E2E paling meyakinkan tapi paling lambat dan paling mudah rusak saat tampilan berubah. Simpan untuk
alur yang paling penting.

## 6. Menulis test yang berguna

- Uji **perilaku**, bukan detail implementasi. Test yang memeriksa nama state internal akan rusak
  setiap kali kamu merapikan kode, walaupun perilakunya tetap benar.
- Satu test, satu alasan untuk gagal. Nama test menjelaskan perilakunya ("menolak bintang di luar
  1-5").
- Test harus bisa dijalankan dalam urutan apa pun, tanpa bergantung pada test lain.
- **Coverage** (persentase baris yang dijalankan test) berguna untuk menemukan bagian yang belum
  diuji, tapi 100% coverage tidak berarti bebas bug. Kualitas pemeriksaan lebih penting dari angka.
- Saat menemukan bug, tulis test yang gagal karena bug itu dulu, baru perbaiki. Bug yang sama tidak
  akan kembali tanpa ketahuan.

## Kesalahan umum

- Hanya menulis E2E, sehingga test lambat dan rapuh.
- Mencari elemen dengan class CSS atau struktur DOM.
- `getBy` untuk sesuatu yang muncul secara async.
- Test komponen yang memanggil API sungguhan.
- Test yang saling bergantung atau berbagi data tanpa dibersihkan.
- Mengejar coverage 100% dengan test yang tidak memeriksa apa pun.

## Ringkasan

- Piramida: banyak unit, sedang integrasi, sedikit E2E.
- Unit test untuk aturan bisnis, termasuk kasus tepi.
- Testing Library: uji seperti pengguna, cari elemen dengan role dan label, `findBy` untuk yang async.
- MSW memberi API tiruan, termasuk keadaan error.
- supertest untuk API, Playwright untuk alur terpenting di browser sungguhan.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [02-latihan-testing](../../../materi-praktikum/02-latihan-testing/TUGAS.md) soal 01–04.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [Docker dari nol](../../03-docker-containerization/01-docker-dari-nol/teori.md).
