# Bab 13. Proyek Latihan

> Prasyarat: bab 1–12.

Soal-soal latihan React dari materi lama, dipindah ke sini supaya semua latihan React ada di satu tempat.
Setiap set punya `README.md`, `TUGAS.md`, `CHECKLIST.md`, folder `soal/`, dan folder `code/` (file yang kamu
isi). Soalnya lebih terbuka dan tidak semuanya punya uji otomatis: tulis uji sendiri (bab 10).

## Daftar set soal

| Set | Isi | Setelah bab |
|---|---|---|
| [React dasar](01-latihan-react/README.md) | 10 soal: JSX, props, state, list, kondisi, effect, context, custom hook, router | 1–9 |
| [Hooks](02-latihan-hooks/README.md) | 5 soal: useState/useEffect, fetch, useRef/useCallback, useContext/useReducer, custom hook | 3, 6, 8, 9, 11 |
| [Router](03-latihan-router/README.md) | 4 soal: routing dasar, nested routes, search params, protected routes | 7 |
| [State](04-latihan-state/README.md) | 5 soal: context, split context, context selector, persist state, keranjang | 8, 9 |
| [Form](05-latihan-form/README.md) | 4 soal: controlled component, validasi per field, async dan multistep, submit | 5, 6 |

## Cara menjalankan

File di `code/` bisa dibuka lewat galeri (`npm run dev`, bagian `bab-13-proyek-latihan`) asal punya
`export default`. Penyesuaian yang mungkin perlu di soal lama:

- `import ... from "react-router-dom"` → ganti menjadi `"react-router"` (di versi 7, keduanya sama).
- `ReactDOM.render(...)` → tidak perlu; galeri yang merender. Cukup `export default` komponennya.
- Komponen yang memakai router dibungkus `MemoryRouter` (bab 7.1).

Untuk menguji, buat file `nama.test.jsx` di sebelah file soal, lalu
`npm run uji -- bab-13-proyek-latihan/01-latihan-react`.

## Bukti selesai

- [ ] Set 01: semua soal, minimal 5 dengan uji sendiri.
- [ ] Set 02–05: semua soal tampil benar di galeri dan dicentang di `CHECKLIST.md`.
- [ ] Set 03 soal 04 (protected routes) dibandingkan dengan `WajibMasuk` di proyek bab 12.
