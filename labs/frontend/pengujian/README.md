# 03 — Latihan Testing

> Pengujian otomatis dengan Vitest, React Testing Library, dan Playwright.

---

## Tujuan Pembelajaran

Setelah menyelesaikan semua soal di modul ini, mahasiswa diharapkan mampu:

1. Menyiapkan **Vitest** untuk proyek React/Vite dengan benar (sama dengan Kelas React)
2. Menulis **unit test** untuk pure functions dan reducer
3. Menulis **integration test** untuk komponen React dengan React Testing Library
4. Melakukan **end-to-end testing** dengan Playwright
5. Mengintegrasikan pipeline testing ke dalam **CI/CD** ([05-latihan-cicd](../../infrastructure/ci-cd/README.md))

---

## Struktur Soal

| # | File Soal | Topik |
|---|-----------|------|
| 01 | `soal/01-unit-testing.md` | Setup Vitest dan penulisan unit test |
| 02 | `soal/02-react-testing.md` | Testing komponen React |
| 03 | `soal/03-integration-testing.md` | Integration testing aplikasi |
| 04 | `soal/04-end-to-end-testing.md` | E2E testing dengan Playwright |

---

## Struktur Kode Template

| # | File Template | Deskripsi |
|---|---------------|-----------|
| 01 | `code/01-unit-testing.test.js` | Unit test untuk pure functions (soal 01) |
| 02 | `code/02-react-testing-library.test.jsx` | React Testing Library untuk komponen umum (soal 02 bagian A) |
| 03 | `code/03-add-to-cart-button.test.jsx` | Tombol keranjang + Context (soal 02 bagian B–E) |
| 04 | `code/04-end-to-end-playwright.spec.js` | E2E test dengan Playwright (soal 04) |
| 05 | `code/05-bonus-reducer-keranjang.test.js` | Bonus: reducer `useReducer`, selector, pemuatan async |

---

## Tools yang Dibutuhkan

- **Node.js** 24 LTS
- **Vitest** 5 + **jsdom** (sama dengan Kelas React)
- **@testing-library/react** 16, **@testing-library/user-event** 14
- **@testing-library/jest-dom** (matcher seperti `toBeInTheDocument`, dipakai lewat `@testing-library/jest-dom/vitest`)
- **Playwright** (`@playwright/test`, versi terbaru)

---

## Prasyarat

- Penguasaan React (LEVEL-3)
- `useReducer` dari [Kelas React bab 08](../../../lessons/05-frontend/react/bab-08-context-dan-reducer/materi.md) (untuk bonus)
- Pemahaman dasar tentang konsep testing: arrange-act-assert

---

## Konvensi Penulisan Test

Gunakan pola **AAA (Arrange-Act-Assert)**:

```js
// Arrange: setup kondisi awal
// Act: eksekusi fungsi/komponen yang diuji
// Assert: verifikasi hasil sesuai ekspektasi
```

Dokumentasikan setiap test case dengan format:
- **Given**: kondisi awal
- **When**: aksi yang dilakukan
- **Then**: hasil yang diharapkan

---

## Langkah Pengerjaan

1. **Baca** `../../../docs/software-engineering/pengujian/` untuk dasar teori
2. **Kerjakan** soal01–03 secara berurutan (unit → integration)
3. **Kerjakan** soal 04 sebagai penutup (E2E)
4. **Jalankan** `npm test` dan pastikan semua test pass

---

**Estimasi Waktu:** 8–10 jam


Kunci jawaban soal 01 dan 02: [solusi-jangan-dibuka-dulu.md](solusi-jangan-dibuka-dulu.md). Buka setelah mencoba sendiri.
