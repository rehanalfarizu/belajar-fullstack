# Kelas React

Langkah setelah [Kelas Node.js + SQL](../../06-backend/nodejs/README.md). Di sini kamu membuat
antarmuka dari komponen, yang mengambil data dari API buatanmu sendiri. Di akhir kelas, perpustakaan dari
Kelas HTML sampai Node menjadi aplikasi utuh: React di depan, Express dan PostgreSQL di belakang.

## Persiapan sekali saja

Untuk pengujian React, gunakan Node.js 22.22.2 atau lebih baru dalam
seri 22, 24.15 atau lebih baru dalam seri 24, atau Node.js 26 ke atas.
Persyaratan ini mengikuti versi jsdom yang dipakai untuk meniru DOM peramban.

```bash
cd lessons/05-frontend/react
npm install
npm run dev        # buka galeri di alamat yang dicetak Vite
```

Kerjakan [latihan konversi HTML ke JSX](bab-01-react-dan-jsx/latihan/03-pindah-html.jsx)
di editor dan jalankan uji soalnya. Berkas awalnya sengaja memiliki sintaks
yang belum sah, sehingga dikeluarkan dari kompilasi galeri.

## Isi setiap bab

```
bab-06-effect-dan-fetch/
├── materi.md     1. baca: penjelasan, kode contoh, hasil asli saat komponen dirender
├── contoh/       2. buka di galeri dan ubah-ubah
├── latihan/      3. kerjakan di sini
├── kunci.md      4. buka terakhir
└── kunci-kode/      (kunci yang panjang, dalam bentuk file)
```

Hampir semua latihan punya **uji otomatis** (Vitest + Testing Library). Dari folder ini:

```bash
npm run uji -- bab-03-state-dan-event                          # semua uji satu bab
npm run uji -- bab-03-state-dan-event/latihan/01-stok          # satu soal
```

Kerjakan sampai semua uji lulus (✓). Jangan ubah file `.test.jsx`. "Hasilnya" di materi adalah teks dari
komponen yang benar-benar dirender, dan semua kunci sudah dijalankan terhadap ujinya.

## Daftar bab

| Bab | Isi |
|---|---|
| [01. React dan JSX](bab-01-react-dan-jsx/materi.md) | Vite, komponen, JSX vs HTML |
| [02. Komponen dan props](bab-02-komponen-dan-props/materi.md) | props, `children`, memecah halaman |
| [03. State dan event](bab-03-state-dan-event/materi.md) | `useState`, state sebagai potret, objek dan array baru |
| [04. Daftar dan kondisi](bab-04-daftar-dan-kondisi/materi.md) | `map` + `key`, jebakan `0 &&`, data turunan |
| [05. Form terkendali](bab-05-form-terkendali/materi.md) | input terkendali, validasi aksesibel |
| [06. useEffect dan fetch](bab-06-effect-dan-fetch/materi.md) | empat keadaan, pembersih, *race condition* |
| [07. React Router](bab-07-react-router/materi.md) | rute, tata letak, parameter, filter di alamat |
| [08. Context dan reducer](bab-08-context-dan-reducer/materi.md) | `useReducer`, context, penyedia + hook |
| [09. Custom hook](bab-09-custom-hook/materi.md) | `usePenyimpanan`, `useDebounce`, `useAmbil` |
| [10. Menguji komponen](bab-10-menguji-komponen/materi.md) | query berbasis peran, `userEvent`, mengukur kualitas uji |
| [11. Performa dan keamanan](bab-11-performa-dan-keamanan/materi.md) | XSS, rahasia, memo, `lazy`, error boundary |
| [12. Proyek: perpustakaan](bab-12-proyek-perpustakaan/materi.md) | frontend untuk API Kelas Node, 27 uji |
| [13. Proyek latihan](bab-13-proyek-latihan/materi.md) | soal-soal latihan lama |
| [14. Proyek mandiri](bab-14-proyek-mandiri/materi.md) | aplikasi kasir dan dasbor untuk usaha nyata |

Waktu yang disarankan: bab 1–4 satu minggu, bab 5–7 satu minggu, bab 8–11 satu minggu, bab 12 satu
minggu, bab 14 satu sampai dua minggu.

## Bukti lulus

Halaman React yang mengambil data dari API-mu sendiri dan menampilkan empat keadaan dengan benar (memuat,
error, kosong, berhasil), dengan uji yang menangkap kalau salah satunya rusak.

## Belum dibahas di kelas ini

Sengaja ditunda supaya kelas ini fokus pada dasar React:

- **TypeScript:** kelas ini memakai JavaScript. Proyek bab 12 dipindah ke TypeScript di
  [Kelas Fullstack bab 00](../../06-backend/integrasi/README.md).
- **TanStack Query:** `useAmbil` di bab 9 dan 12 sengaja ditulis manual supaya kamu paham masalahnya
  (status, pembatalan, *race condition*). Di industri, pola ini biasanya diganti TanStack Query, yang
  dipelajari di Kelas Fullstack bab 05.
- **CSS Modules atau Tailwind:** kelas ini memakai CSS biasa dari Kelas CSS.

## Langkah berikutnya

[Kelas Laravel](../../06-backend/laravel/README.md): backend kedua. Frontend dari bab 12
akan diarahkan ke API Laravel tanpa diubah, jadi simpan baik-baik kode bab 12 dan uji integrasinya.
