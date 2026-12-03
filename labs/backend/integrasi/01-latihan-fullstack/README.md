# 01 — Latihan Fullstack (REST, API Design, Fetch/Axios, Auth Middleware)

## Tujuan
Memahami cara membangun komunikasi antara frontend (React) dan backend (Express) menggunakan REST API, desain endpoint yang baik, pagination/filter, dan JWT authentication middleware.

---

## Struktur Folder

```text
01-latihan-fullstack/
├── soal/
│   ├── 02-api-design.md
│   ├── 03-fetch-axios.md
│   └── 04-auth-middleware.md
├── code/
│   ├── 01-rest-principles.mjs
│   ├── 02-api-design.mjs
│   ├── 03a-rest-api-crud.mjs
│   ├── 03b-fetch-axios.js
│   ├── 04-auth-middleware.mjs
│   └── 05-bonus-pagination-filter.mjs
├── README.md
├── TUGAS.md
├── CHECKLIST.md
└── solusi-jangan-dibuka-dulu.md
```

---

## Daftar Latihan

Nomor berkas awal latihan sama dengan nomor soal. Soal 01 dan 05 (bonus pagination)
tidak punya file soal; panduannya ada di
`TODO(human)` di dalam starter.

| # | Judul | File Soal | File Code |
|---|-------|-----------|-----------|
| 01 | REST Principles | (tidak ada, lihat TODO di starter) | `01-rest-principles.mjs` |
| 02 | Praktik yang dianjurkan untuk desain API | `02-api-design.md` | `02-api-design.mjs` |
| 03 | Fetch & Axios (+ CRUD backend) | `03-fetch-axios.md` | `03a-rest-api-crud.mjs` (backend), `03b-fetch-axios.js` (frontend) |
| 04 | Auth Middleware (JWT) | `04-auth-middleware.md` | `04-auth-middleware.mjs` |
| 05 (bonus) | Pagination & Filter | (tidak ada, lihat TODO di starter) | `05-bonus-pagination-filter.mjs` |

---

## Prasyarat

- Node.js & npm terinstall
- Sudah menyelesaikan LEVEL-3 (React dasar + Express dasar)
- Pasang dependensi:
  ```bash
  npm install express cors jsonwebtoken bcryptjs axios
  ```

---

## Cara Install & Jalankan

### 1. Setup Folder
```bash
cd labs/backend/integrasi/01-latihan-fullstack
```

### 2. Pasang dependensi
```bash
npm install express cors jsonwebtoken bcryptjs axios
```

### 3. Jalankan Backend (tiap latihan punya file sendiri)

Starter memakai ESM (`import`) dengan ekstensi `.mjs`, sama seperti Kelas Node.
`.env` dibaca langsung oleh Node lewat `--env-file`, tanpa paket `dotenv`.

```bash
node --env-file-if-exists=.env code/01-rest-principles.mjs          # port 3001
node --env-file-if-exists=.env code/02-api-design.mjs               # port 3001
node --env-file-if-exists=.env code/03a-rest-api-crud.mjs           # port 3001
node --env-file=.env code/04-auth-middleware.mjs                    # port 3001 (.env berisi JWT_SECRET)
node --env-file-if-exists=.env code/05-bonus-pagination-filter.mjs  # port 3001
```

### 4. Test API dengan curl
```bash
# GET all (latihan 01)
curl -i http://localhost:3001/api/users

# POST create (latihan 01)
curl -i -X POST http://localhost:3001/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@test.com","role":"user"}'

# Ambil token percobaan (latihan 04)
curl -X POST http://localhost:3001/api/auth/token \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com"}'

# Route terproteksi (latihan 04)
curl -i http://localhost:3001/api/protected/profile \
  -H "Authorization: Bearer <token>"
```

### 5. Frontend (React)
```bash
npm create vite@latest client -- --template react
cd client
npm install react-router axios
npm run dev
```
Edit `vite.config.js` tambahkan proxy ke backend:
```js
server: { proxy: { '/api': 'http://localhost:3001' } }
```

---

## Alur Pengerjaan

1. Baca soal di `soal/XX-*.md`
2. Baca template code di `code/XX-*.js`
3. Lengkapi bagian `TODO(human)` — bagian utama untuk dikerjakan. Tiap TODO
   punya "Selesai kalau" sebagai kriteria uji
4. Jawaban lengkap ada di `solusi-jangan-dibuka-dulu.md`. Buka SETELAH
   mencoba sendiri dan mencatat kebuntuanmu di jurnal
5. Jalankan server dan test dengan curl atau Postman
6. Bangun frontend sesuai instruksi di section FRONTEND

---

## Tips
- Gunakan **Postman** atau **Insomnia** untuk test API manual
- Gunakan **browser DevTools → Network** untuk lihat request/response
- Baca pesan galat dari Express — biasanya sudah cukup jelas
- Untuk soal auth, selalu sediakan `.env` dengan `JWT_SECRET`
- Frontend section di setiap file code berisi komponen React yang perlu diimplementasikan

---

**Setelah selesai: lanjut ke [03-latihan-auth-fullstack](../03-latihan-auth-fullstack/)**
