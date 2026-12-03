# TUGAS — Testing (Vitest, React Testing Library, MSW, Playwright)

Test otomatis adalah jaring pengaman: kamu berani mengubah kode karena ada yang
memberi tahu kalau sesuatu rusak. Di sini kamu belajar menulis test yang
**berguna**, bukan sekadar menaikkan angka coverage.

## Hasil Akhir yang Diharapkan

1. Unit test untuk fungsi murni, termasuk kasus tepi dan test parametrik.
2. Test komponen React yang mengetes **perilaku yang dilihat user**, bukan detail
   implementasi.
3. Integration test halaman produk dengan API palsu (MSW), termasuk skenario
   error.
4. Satu atau dua alur end-to-end dengan Playwright (login, belanja).
5. Kebiasaan: menulis test yang gagal dulu, baru membuatnya lulus.

---

## Daftar soal dan berkas awal latihan

| No | Soal | Starter yang diedit (salinannya) | Estimasi |
| --- | --- | --- | --- |
| 01 | `soal/01-unit-testing.md` | `labs/frontend/pengujian/code/01-unit-testing.test.js` (kode yang diuji tersedia, test berupa `test.todo`) | 100 menit |
| 02 | `soal/02-react-testing.md` | `labs/frontend/pengujian/code/02-react-testing-library.test.jsx` (bagian A, komponen tersedia, test berupa `test.todo`) lalu `labs/frontend/pengujian/code/03-add-to-cart-button.test.jsx` (bagian B–E, tombol + Context) | 100 menit |
| 03 | `soal/03-integration-testing.md` | Tidak ada starter. Tulis dari nol (lihat catatan) | 100 menit |
| 04 | `soal/04-end-to-end-testing.md` | `labs/frontend/pengujian/code/04-end-to-end-playwright.spec.js` (kerangka `test.fixme`, isi sendiri) | 110 menit |
| Bonus | Tidak ada soal | `labs/frontend/pengujian/code/05-bonus-reducer-keranjang.test.js` (reducer `useReducer` dari Kelas React bab 08, test berupa `test.todo`) | 45 menit |

### Catatan

- Alat uji sama dengan Kelas React: **Vitest** + Testing Library. Kalau di
  tempat kerja nanti kamu bertemu Jest, sintaksnya hampir sama: `vi.fn()` di
  Vitest = `jest.fn()` di Jest, `vi.spyOn` = `jest.spyOn`, dan seterusnya.
- Soal 02 punya dua file. `02-react-testing-library` berisi komponen umum
  (`Counter`, `TodoList`, `SearchFilter`, `UserProfile`). `03-add-to-cart-button`
  berisi tombol keranjang yang bekerja bersama `CartProvider`, sekaligus
  pemanasan untuk soal 03.
- Soal 03 membahas Product Listing Page dengan MSW. Tidak ada starter: menyusun
  halaman kecil dan handler MSW-nya sendiri adalah bagian dari latihan.
- Semua kunci jawaban ada di
  [solusi-jangan-dibuka-dulu.md](solusi-jangan-dibuka-dulu.md). Kunci soal 01,
  02, dan bonus sudah dijalankan dan lulus. Buka hanya setelah kamu mencoba
  sungguh-sungguh.
- Soal 04 meminta file workflow `.github/workflows/e2e.yml`. Itu dilatih lagi di
  [05-latihan-cicd](../../infrastructure/ci-cd/TUGAS.md).

---

## Cara Menjalankan

File test tidak bisa jalan sendirian. Butuh proyek dan alat uji.

```bash
npm create vite@latest latihan-testing -- --template react
cd latihan-testing
npm install
npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom \
  @testing-library/user-event
npm install -D msw                      # soal 03
npm install -D axe-core                 # soal 02 bagian E (opsional)
npm install -D @playwright/test         # soal 04
npx playwright install chromium         # soal 04
```

- Tambahkan bagian `test` di `vite.config.js` dan satu file setup, persis seperti
  [vite.config.js Kelas React](../../../lessons/05-frontend/react/vite.config.js)
  dan [alat/siapkan-uji.js](../../../lessons/05-frontend/react/alat/siapkan-uji.js).
  Tidak perlu Babel: Vite sudah membaca JSX.
- Tambahkan script `"test": "vitest"` di `package.json`.
- Jalankan: `npx vitest run nama-file` (sekali jalan) atau `npx vitest` (mode
  pantau). E2E: `npx playwright test`.
- Salin file dari `code/` ke folder `src/` proyekmu, lalu jalankan dari sana.
- Tes E2E butuh aplikasi yang berjalan (`npm run dev`) dan halaman login/produk
  nyata. Kamu perlu membuat aplikasi kecil dengan halaman itu (bisa dari
  [Level 4](../../backend/integrasi/03-latihan-auth-fullstack/TUGAS.md)).

---

## Langkah Pengerjaan

1. **Soal 01** — mulai dari fungsi paling sederhana. Untuk tiap fungsi, tulis
   daftar kasus di kertas: normal, kosong, `null`, angka negatif, sangat besar.
   Tulis test **sebelum** mengisi implementasinya, lihat gagal (merah), baru
   hijau.
2. **Soal 02** — tanyakan: "apa yang user lihat dan lakukan?" Cari elemen dengan
   role/label (`getByRole`), bukan class CSS. Pakai `userEvent` untuk klik dan
   ketik.
3. **Soal 03** — daftarkan dulu endpoint yang dipanggil halaman. Buat handler MSW
   untuk sukses, lalu untuk error 500 dan daftar kosong. Test tiap skenario.
4. **Soal 04** — pilih satu alur terpenting saja dulu (login). Ketahui kapan
   E2E layak dipakai: alur kritis, bukan semua kombinasi.
5. **Coverage** — jalankan, lihat baris yang belum tercakup, lalu tanyakan
   apakah baris itu perlu dites. Jangan mengejar angka 100%.

Teori: [Testing](../../../docs/software-engineering/pengujian/README.md).

---

## Petunjuk Kalau Macet

### Level 1 — Error umum

- `document is not defined` → `test.environment` belum `"jsdom"` di
  `vite.config.js`.
- `Invalid Chai property: toBeInTheDocument` → file setup belum mengimpor
  `@testing-library/jest-dom/vitest`, atau belum didaftarkan di `setupFiles`.
- `describe is not defined` → impor `describe`, `test`, `expect` dari `"vitest"`
  di awal file.
- `Unable to find an element with the role...` → baca daftar role yang
  tersedia di pesan error. Itu petunjuk langsung.
- `act(...)` warning → ada update state yang belum ditunggu. Pakai `await` pada
  `userEvent` dan `findBy...` untuk elemen yang muncul belakangan.

### Level 2 — Lihat buktinya

- `screen.debug()` mencetak DOM saat itu. Taruh sebelum assertion yang gagal.
- Tambahkan sementara `console.log` di komponen untuk melihat props yang masuk.
- Playwright: `npx playwright test --ui` atau `--headed`, dan buka trace
  (`npx playwright show-trace`) untuk melihat setiap langkah.
- Cek apakah test lulus karena **benar**, bukan karena tidak memeriksa apa-apa:
  rusak-kan implementasinya dengan sengaja, test harus merah.

### Level 3 — Perkecil masalah

- Test flaky (kadang lulus, kadang gagal)? Cari `setTimeout`, urutan async, atau
  data yang dipakai bersama antar test. Setiap test harus berdiri sendiri.
- Mocking terlalu rumit? Tanya: apakah ini bisa dites tanpa mock sama sekali?
  MSW membantu karena mock di level jaringan, bukan di level fungsi.

### Dokumentasi

- vitest.dev → Getting Started, Expect, Mocking (`vi.fn`, `vi.spyOn`), Fake Timers.
- testing-library.com → "Guiding Principles", "Queries → About Queries",
  "user-event".
- mswjs.io → Getting started.
- playwright.dev → "Writing tests", "Best Practices".

---

## Cara Mengecek Hasil Sendiri

```bash
npx vitest run --coverage   # pertama kali akan meminta memasang @vitest/coverage-v8
npx playwright test
```

- [ ] Semua test hijau, dan tidak ada test yang di-`skip` atau `.only`.
- [ ] **Uji mutasi manual:** ubah satu operator di kode yang dites (misalnya `+`
      jadi `-`). Minimal satu test harus gagal. Kalau tidak ada, test-mu lemah.
- [ ] Test komponen tidak bergantung pada class CSS atau struktur DOM internal.
- [ ] Ada test untuk jalur gagal (API error, input kosong), bukan hanya jalur
      sukses.
- [ ] Test bisa dijalankan dalam urutan acak dan tetap lulus
      (`npx vitest run --sequence.shuffle`).
- [ ] Laporan Playwright (`playwright-report/`) bisa dibuka dan menunjukkan
      langkah tiap test.

---

## Setelah Selesai

Isi [CHECKLIST.md](CHECKLIST.md), lalu lanjut ke
[04-latihan-docker](../../infrastructure/docker/TUGAS.md).
