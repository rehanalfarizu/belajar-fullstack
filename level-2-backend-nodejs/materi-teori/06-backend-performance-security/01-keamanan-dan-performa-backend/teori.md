# Keamanan dan Performa Backend: Dari "Jalan" ke "Siap Dipakai"

> Waktu baca: 25 menit. Prasyarat: semua topik Level 2 sebelumnya. Dibaca di akhir Fase 3
> atau saat menyiapkan proyek portofolio.

## Kenapa ini penting

API yang lolos uji di Postman belum tentu siap dipakai orang lain. Di internet, ada yang
mengirim input aneh, menebak password ribuan kali, atau membuat data sampai jutaan baris.
Topik ini mengumpulkan kebiasaan kecil yang membedakan proyek latihan dari proyek yang bisa
kamu banggakan di interview. Tidak ada yang rumit; yang sulit adalah **ingat melakukannya**.

## Keamanan: tujuh kebiasaan

### 1. Validasi semua input di server

Sudah dibahas berulang kali, karena memang paling penting. Cek tipe, panjang, format, dan nilai
yang diizinkan **sebelum** dipakai. Untuk aturan yang banyak, library validasi (misalnya Zod atau
express-validator) membuat aturannya rapi di satu tempat.

### 2. Parameterized query, selalu

Tidak ada pengecualian. Lihat [Node dan PostgreSQL](../../03-database-sql-postgresql/02-node-dan-postgresql/teori.md).

### 3. Rahasia di variabel lingkungan

`DATABASE_URL`, `JWT_SECRET`, kunci API pihak ketiga: di `.env` (lokal) atau pengaturan server
(production), tidak pernah di kode atau di Git.

### 4. Jangan bocorkan detail ke klien

Error handler membalas pesan umum untuk 500. Stack trace, pesan database, dan nama tabel hanya
masuk log. Jangan kembalikan kolom `password_hash` di respons (hindari `SELECT *` untuk user).

### 5. Batasi percobaan (*rate limiting*)

Tanpa batas, penyerang bisa mencoba ribuan password per menit di `/api/auth/login`. Middleware
seperti `express-rate-limit` membatasi, misalnya, 5 percobaan login per menit per alamat IP, lalu
membalas **429 Too Many Requests**.

### 6. Header keamanan dan CORS

- Paket `helmet` menambahkan header yang memberi tahu browser untuk menolak beberapa jenis
  serangan (misalnya halamanmu dimuat diam-diam di dalam iframe situs lain).
- **CORS** menentukan situs mana yang boleh memanggil API-mu dari browser. Izinkan hanya alamat
  frontend-mu, jangan `*` untuk API yang memakai login. Detailnya di
  [Level 4: CORS dan cookie](../../../../level-4-fullstack-integrasi/materi-teori/02-cors-cookies/README.md).

### 7. Periksa kepemilikan data

Login ≠ boleh mengakses segalanya. Setiap query untuk data milik user memakai id dari token
(lihat IDOR di [hash password dan JWT](../../05-authentication-jwt/01-hash-password-dan-jwt/teori.md)).

## Performa: lima kebiasaan

### 1. Jangan kirim semua data: paginasi

`GET /api/transaksi` yang mengembalikan 200.000 baris membuat server, jaringan, dan browser
sama-sama lambat. Pakai `LIMIT` dan `OFFSET` (atau *cursor*):

```text
GET /api/transaksi?halaman=3&per_halaman=20
→ SELECT ... ORDER BY id LIMIT 20 OFFSET 40
```

Batasi juga nilai maksimal `per_halaman` di server, supaya tidak ada yang meminta 1.000.000.

### 2. Index untuk kolom yang sering dicari

Tanpa index, database membaca **seluruh tabel** untuk mencari baris yang cocok. Hasil nyata
`EXPLAIN` di tabel 200.000 baris:

```sql
EXPLAIN SELECT * FROM transaksi WHERE pelanggan_id = 42;
-- Seq Scan on transaksi  (cost=0.00..3582.00 ...)      ← membaca semua baris

CREATE INDEX idx_transaksi_pelanggan ON transaksi (pelanggan_id);

EXPLAIN SELECT * FROM transaksi WHERE pelanggan_id = 42;
-- Bitmap Index Scan on idx_transaksi_pelanggan  (cost=0.00..4.45 ...)  ← lewat index
```

Perkiraan biayanya turun dari ribuan menjadi puluhan. Index seperti daftar indeks di belakang buku:
langsung ke halaman yang tepat, tanpa membaca seluruh buku. Primary key dan kolom `UNIQUE` sudah
otomatis punya index; foreign key **tidak**, jadi kolom seperti `pelanggan_id` sering perlu index
sendiri. Jangan memberi index ke semua kolom: setiap index memperlambat `INSERT` dan `UPDATE`.

### 3. Hindari N+1 query

```javascript
// ❌ 1 query untuk pesanan + N query untuk setiap pelanggan
const pesanan = await ambilSemuaPesanan();           // 1 query
for (const p of pesanan) {
  p.pelanggan = await ambilPelanggan(p.pelanggan_id); // N query
}
```

Dengan 100 pesanan, ada 101 query. Gabungkan dengan satu `JOIN`, atau satu query
`WHERE id = ANY($1)` untuk semua id sekaligus. Pola ini juga muncul di ORM (Sequelize, Eloquent),
dan sering ditanyakan di interview.

### 4. Kerjakan yang bisa paralel secara bersamaan

Dua query yang tidak saling bergantung: `Promise.all`, bukan dua `await` berurutan (lihat
[async dan await](../../../../level-1-dasar-web/materi-teori/03-javascript-fundamental/08-async-dan-await/teori.md)).

### 5. Ukur dulu, baru optimasi

Jangan menebak bagian mana yang lambat. Catat waktu setiap request (middleware logger dengan
durasi), pakai `EXPLAIN ANALYZE` untuk query, lalu perbaiki yang benar-benar lambat.

## Daftar periksa sebelum proyek dipamerkan

- [ ] Semua input divalidasi di server, pesan error jelas (400/409/422).
- [ ] Semua query memakai `$1, $2, ...`.
- [ ] `.env` tidak ada di Git; ada `.env.example`.
- [ ] Error 500 tidak membocorkan detail; ada error handler dan 404 handler.
- [ ] Password di-hash dengan bcrypt; respons tidak pernah memuat hash.
- [ ] Endpoint login dibatasi percobaannya.
- [ ] Data milik user dicek kepemilikannya.
- [ ] Daftar data memakai paginasi; kolom pencarian utama punya index.
- [ ] CORS hanya mengizinkan alamat frontend.

## Ringkasan

- Keamanan: validasi, parameterized query, rahasia di env, pesan error umum, rate limit,
  helmet + CORS, cek kepemilikan.
- Performa: paginasi, index untuk kolom yang dicari, hindari N+1, paralelkan yang independen,
  ukur sebelum optimasi.

## Lanjut

- Mendalami keamanan web: [Level 4: security](../../../../level-4-fullstack-integrasi/materi-teori/06-security/README.md)
  dan praktikum [OWASP Top 10](../../../../level-4-fullstack-integrasi/materi-praktikum/04-latihan-security/soal/01-owasp-top-10.md).
- Referensi lengkap: [backend performance & security](../README.md).
