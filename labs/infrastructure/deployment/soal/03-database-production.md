# SOAL 03 — Database di Production

## Tujuan
Mengonfigurasi database untuk environment production, memahami perbedaan development vs production database setup, dan membuat seed/migration scripts.

---

## Studi Kasus

```
Development:
- SQLite: database.sqlite (local file)
- No password needed

Production:
- PostgreSQL di Railway
- Connection string: postgresql://user:password@host:port/database
- Credentials di environment variables
```

---

## Tugas

### Soal 3A — Development vs Production DB

```bash
# 1. Mengapa SQLite tidak cocok untuk production?
#    Apa keterbatasan utamanya?
# Jawaban:

# 2. PostgreSQL vs MySQL — kapan memilih salah satu?
# Jawaban:

# 3. Di environment production, siapa yang bertanggung jawab untuk backup?
#    Bagaimana backup strategy yang baik?
# Jawaban:
```

### Soal 3B — Database Connection Setup
Lihat file `code/03-database-production.mjs`. Lengkapi:

```javascript
// ============================================
// DATABASE CONNECTION (Development vs Production)
// ============================================

// TODO 1: Install dependencies
// npm install pg
// Jalankan dengan: node --env-file=.env server.mjs

// TODO 2: Environment-based configuration
// Repo ini memakai PostgreSQL yang SAMA di laptop (docker compose) dan di
// production, supaya bug "jalan di laptop, rusak di server" berkurang.
const config = {
  development: {
    // connectionString: process.env.DATABASE_URL
    //   (postgresql://belajar:belajar@localhost:5432/perpus dari docker compose)
    // ssl: false
  },
  production: {
    // connectionString: process.env.DATABASE_URL
    // ssl: { ca: process.env.DATABASE_CA_CERT }
    //   JANGAN { rejectUnauthorized: false }: itu mematikan verifikasi
    //   sertifikat, jadi koneksi bisa disadap.
  }
};

// TODO 3: Get environment
const env = process.env.NODE_ENV || 'development';

// TODO 4: Create pool (PostgreSQL)
// (tulis sendiri: buat pool dari DATABASE_URL; SSL hanya aktif di production)

// TODO 5: Test connection
async function testConnection() {
  // try/catch: SELECT NOW()
  // log: "Database connected: {timestamp}"
  // catch: "Connection failed: {error}"
}

// TODO 6: Query helper
async function query(text, params) {
  // pool.query(text, params)
  // return rows
  // catch: throw error dengan context
}

// TODO 7: Health check
app.get('/api/health/db', async (req, res) => {
  // Test connection
  // Return: { db: "connected", timestamp }
});

// ============================================
// MIGRATIONS (Simple version)
// ============================================

// TODO 8: createTables function
async function createTables() {
  // CREATE TABLE IF NOT EXISTS users (...)
  // CREATE TABLE IF NOT EXISTS posts (...)
  // CREATE TABLE IF NOT EXISTS comments (...)
}

// TODO 9: seedData function (for testing)
async function seedData() {
  // INSERT sample users
  // INSERT sample posts
}

// TODO 10: Run migrations on startup (conditional)
if (env === 'development') {
  // createTables() + seedData()
}
```

### Soal 3C — Praktik yang dianjurkan untuk migrasi SQL

```bash
# 1. Apa itu database migration?
#    Mengapa penting untuk memiliki migration scripts?
# Jawaban:

# 2. Bagaimana cara handle schema changes tanpa kehilangan data production?
#    (Hints: migrations vs new DB, backup first)
# Jawaban:

# 3. Apa perbedaan antara migrations dan seed data?
# Jawaban:
```

### Soal 3D — Connection String Management

```bash
# 1. Format connection string PostgreSQL:
# postgresql://user:password@host:port/database
#
# breakdown:
# - user: ?
# - password: ?
# - host: ?
# - port: default PostgreSQL?
# - database: ?

# 2. Di Railway, DATABASE_URL sudah include credentials?
#    Atau perlu diset manual?

# 3. Apa risiko jika connection string ter-expose di GitHub?
# Jawaban:
```

---

## Daftar periksa variabel lingkungan

Variabel yang dibutuhkan: `DATABASE_URL`, `JWT_SECRET`, dan `NODE_ENV`. Tulis sendiri dua daftar:

| Variabel | Nilai di development | Nilai di production |
|----------|----------------------|---------------------|
| `DATABASE_URL` | ? | ? |
| `JWT_SECRET` | ? | ? |
| `NODE_ENV` | ? | ? |

> Belum ketemu? Tulis dulu versimu. Kalau benar-benar buntu, solusi ada di [`../solusi-jangan-dibuka-dulu.md`](../solusi-jangan-dibuka-dulu.md), bagian "03-database-production — Environment Variables Checklist".
>
> Pertanyaan pemandu: di mana tiap variabel disimpan di development dan di production, dan kenapa `JWT_SECRET` production tidak boleh sama dengan yang di development?

---

## Kriteria Penilaian
- [ ] Database connection menggunakan environment variables
- [ ] Development dan production sama-sama PostgreSQL; SSL production memverifikasi sertifikat
- [ ] Connection SSL dikonfigurasi untuk production
- [ ] Health check endpoint menguji koneksi database
- [ ] Migration/seed functions tersedia
> **Catatan:** contoh jawaban untuk bagian yang bertanda "(tulis sendiri ...)" ada di [`solusi-jangan-dibuka-dulu.md`](../solusi-jangan-dibuka-dulu.md). Buka setelah punyamu jalan atau benar-benar buntu.
