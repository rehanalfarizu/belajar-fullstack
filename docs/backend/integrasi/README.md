# Level 4 — Integrasi fullstack

> Hubungkan frontend dengan backend melalui API, kelola autentikasi, dan terapkan aplikasi ke lingkungan tujuan.

---

## 📋 Struktur Folder

```
LEVEL-4/
├── materi-teori/                  → Konsep Fullstack
│   ├── 01-rest-api-design/
│   ├── 02-cors-cookies/
│   ├── 03-auth-fullstack/
│   ├── 04-ssr-ssg-nextjs/
│   ├── 05-deployment/
│   ├── 06-security/
│   └── 07-production-optimization/
├── materi-praktikum/             → Latihan Fullstack (kerjakan urut)
│   ├── 01-latihan-fullstack/       ← kerjakan DULU (REST, fetch/axios, middleware)
│   ├── 02-latihan-auth/            ← lanjut ke autentikasi di backend
│   ├── 03-latihan-auth-fullstack/
│   ├── 04-latihan-deployment/
│   └── 05-latihan-security/
├── tutorial/                       → Studi kasus dan panduan langkah demi langkah
│   ├── 01-fullstack-blog-app.md
│   ├── 01-membuat-fullstack-app-pertama.md
│   └── 02-auth-dan-deployment.md
├── software/                       → Pemasangan dan penyiapan alat
│   ├── 01-vercel-render-deploy.md
│   └── 02-postgresql-dan-mongodb-install.md
├── SELF_PROBLEM_SOLVING.md
└── README.md
```

---

## 📖 Materi Teori

Tujuh modul teori fullstack:

1. **Desain REST API.** Pelajari kontrak permintaan dan respons, kode status,
   paginasi, serta idempotensi. Operasi idempoten memberi efek yang sama meski diulang.
2. **CORS dan cookie.** Atur akses lintas origin, pengiriman kredensial, atribut
   `SameSite`, dan perlindungan terhadap pemalsuan permintaan lintas situs (CSRF).
3. **Autentikasi fullstack.** Kelola kata sandi, sesi atau JWT, pembaruan token,
   dan pemeriksaan hak akses.
4. **Penyusunan tampilan di Next.js.** Pelajari Server dan Client Components,
   pembuatan halaman saat server menerima permintaan (SSR), pembuatan halaman
   statis (SSG), dan pengambilan data.
5. **Penerapan aplikasi.** Siapkan lingkungan, platform, proxy, dan migrasi basis data.
6. **Keamanan.** Validasi masukan, cegah injeksi, lindungi aplikasi dari XSS dan
   CSRF, serta atur header HTTP dan batas laju permintaan.
7. **Optimasi produksi.** Ukur waktu respons dari awal hingga akhir. Tinjau cache
   HTTP, CDN untuk distribusi konten, basis data, antrean, dan penyusunan tampilan.
   Periksa apakah rilis baru menurunkan performa.

---

## 🏋️ Praktikum

Ikuti README dan soal di setiap folder, dari 01 sampai 05. Latih integrasi
operasi CRUD, autentikasi di server dan antarmuka, penerapan, dan keamanan.
Mulailah dari berkas di `code/` dan isi bagian bertanda `TODO(human)`. Setelah
mencoba sendiri, bandingkan jawabanmu dengan `solusi-jangan-dibuka-dulu.md` jika
tersedia.

Gunakan cookie `HttpOnly` untuk sesi peramban. Pada klien API yang memakai bearer
token, pemegang token dapat menggunakannya untuk mengakses API sesuai izinnya.
Hindari penyimpanan token autentikasi di `localStorage`.

Selesaikan [optimasi produksi](../../software-engineering/performa-produksi/README.md)
dan [pemecahan masalah mandiri](../../../assessments/integrasi.md) sebelum lanjut ke Level 5.

---

**Setelah menyelesaikan LEVEL-4, lanjut ke [LEVEL-5](../../software-engineering/lanjutan/)**
