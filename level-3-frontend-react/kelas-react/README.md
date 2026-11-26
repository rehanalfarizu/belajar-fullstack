# Kelas React

Langkah setelah [Kelas Node.js + SQL](../../level-2-backend-nodejs/kelas-node/README.md). Di sini kamu membuat
antarmuka dari komponen, yang mengambil data dari API buatanmu sendiri. Di akhir kelas, perpustakaan dari
Kelas HTML sampai Node menjadi aplikasi utuh: React di depan, Express dan PostgreSQL di belakang.

## Persiapan sekali saja

```bash
cd level-3-frontend-react/kelas-react
npm install
npm run dev        # galeri semua contoh, latihan, dan kunci: http://localhost:5173
```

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
