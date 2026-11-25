# Berpikir seperti Penyerang: Keamanan Aplikasi Fullstack

> Waktu baca: 30 menit. Prasyarat: [keamanan backend](../../../../level-2-backend-nodejs/materi-teori/06-backend-performance-security/01-keamanan-dan-performa-backend/teori.md),
> [keamanan frontend](../../../../level-3-frontend-react/materi-teori/06-frontend-performance-security/01-performa-dan-keamanan-frontend/teori.md),
> dan [CORS dan cookie](../../02-cors-cookies/01-cors-dan-cookie/teori.md).

## Kenapa ini penting

Di Level 2 dan 3 kamu sudah belajar kebiasaan aman di backend dan frontend secara terpisah.
Sekarang aplikasimu sudah online, sehingga siapa pun di internet bisa mencobanya, termasuk bot
yang memindai ribuan situs setiap hari.

Topik ini mengajak kamu berganti peran: bukan "bagaimana membuat fitur ini jalan", tapi "kalau aku
mau merusak aplikasi ini, aku coba apa dulu?"

## Analogi: memeriksa rumah sendiri

Pemilik rumah yang baik berjalan mengelilingi rumahnya dan bertanya: jendela mana yang bisa dibuka
dari luar? Apakah kunci cadangan ada di bawah pot? Apakah pintu belakang terkunci? Ia tidak
menunggu pencuri datang untuk mengetahuinya.

## 1. Tiga kebiasaan berpikir penyerang

1. **Semua yang datang dari klien bisa dipalsukan**: body, query string, header, cookie, id di URL,
   bahkan role. Frontend-mu hanyalah salah satu cara mengirim request. Curl juga bisa.
2. **Coba nilai yang tidak diharapkan**: kosong, sangat panjang, negatif, teks di kolom angka, id
   milik orang lain, karakter `'`, `<`, `%`.
3. **Coba berulang kali**: ribuan percobaan login, ribuan request per menit.

## 2. OWASP Top 10

OWASP adalah komunitas keamanan yang menerbitkan daftar risiko keamanan aplikasi web yang paling
sering ditemukan. Versi terbaru adalah **OWASP Top 10:2025**:

| Kode | Nama | Contoh di aplikasi toko buku |
|---|---|---|
| A01 | Broken Access Control | User A bisa mengubah pesanan user B dengan mengganti id di URL |
| A02 | Security Misconfiguration | Pesan error menampilkan stack trace, CORS `*` untuk API dengan login |
| A03 | Software Supply Chain Failures | Library dengan celah yang tidak pernah diperbarui, paket npm palsu |
| A04 | Cryptographic Failures | Password disimpan apa adanya atau dengan MD5, situs tanpa HTTPS |
| A05 | Injection | Pencarian yang menyusun SQL dengan menggabungkan teks |
| A06 | Insecure Design | Reset password lewat pertanyaan "nama hewan peliharaan" |
| A07 | Authentication Failures | Login tanpa batas percobaan, JWT tanpa masa berlaku |
| A08 | Software or Data Integrity Failures | Harga barang diambil dari body request, bukan dari database |
| A09 | Security Logging & Alerting Failures | Ribuan login gagal tanpa ada yang tercatat |
| A10 | Mishandling of Exceptional Conditions | Error tidak ditangani sehingga server crash, atau gagal dalam keadaan "terbuka" |

> Soal praktikum `04-latihan-security/01` memakai daftar versi 2021. Sebagian besar kategorinya
> sama dengan nama atau urutan yang berbeda (misalnya Injection dulu A03, sekarang A05). Pakai
> daftar di soal untuk mengerjakan soal, dan ketahui bahwa versi terbarunya adalah 2025.

Nomor 1 di daftar ini, **Broken Access Control**, adalah masalah yang paling sering ditemukan.
Pengecekan kepemilikan (`pesanan.user_id === req.user.sub`) yang dibahas di topik JWT Level 2 adalah
pertahanan utamanya.

## 3. Validasi input dengan skema (Zod)

Validasi dengan banyak `if` cepat menjadi berantakan. Library skema seperti **Zod** membuatnya
rapi dan menghasilkan pesan error per isian. Contoh berikut diuji dengan Zod 4:

```js
const { z } = require("zod");

const produkSchema = z.object({
  nama: z.string().trim().min(3, "Nama minimal 3 huruf").max(100),
  harga: z.number().int().positive("Harga harus lebih dari 0"),
  kategori: z.enum(["makanan", "minuman"]),
  stok: z.number().int().min(0).default(0),
});

const validasi = (schema) => (req, res, next) => {
  const hasil = schema.safeParse(req.body);
  if (!hasil.success) {
    return res.status(400).json({
      error: { kode: "VALIDASI_GAGAL", pesan: "Data tidak valid", detail: z.flattenError(hasil.error).fieldErrors },
    });
  }
  req.body = hasil.data; // pakai data yang sudah dibersihkan
  next();
};

app.post("/api/produk", validasi(produkSchema), simpanProduk);
```

Hasil percobaan:

| Input | Hasil |
|---|---|
| `{ nama: "  Teh Manis ", harga: 5000, kategori: "minuman" }` | lolos, menjadi `{ nama: "Teh Manis", harga: 5000, kategori: "minuman", stok: 0 }` |
| `{ nama: "Te", harga: "5000", kategori: "snack" }` | gagal: `nama: ["Nama minimal 3 huruf"]`, `harga: ["Invalid input: expected number, received string"]`, `kategori: ["Invalid option: expected one of \"makanan\"\|\"minuman\""]` |
| `{ nama: "Kopi", harga: 3000, kategori: "minuman", role: "admin" }` | lolos, tapi `role` **dibuang** dari hasil |

Perhatikan baris ketiga. Isian yang tidak ada di skema dibuang, sehingga penyerang tidak bisa
menyelipkan `role: "admin"` atau `harga_beli: 1` ke perintah `INSERT`. Ini salah satu alasan
memakai `req.body = hasil.data`, bukan `req.body` asli. Kalau ingin menolak isian asing sama sekali,
pakai `produkSchema.strict()` (pesannya `Unrecognized key: "role"`).

Untuk query string, semua nilai berupa teks. Pakai `z.coerce`:

```js
const querySchema = z.object({ halaman: z.coerce.number().int().min(1).default(1) });
// { halaman: "3" } → { halaman: 3 },  {} → { halaman: 1 },  { halaman: "abc" } → gagal
```

> API Zod berubah antar versi mayor. Cek `npm ls zod`, lalu baca dokumentasi untuk versi yang
> terpasang.

## 4. Injection: kasus yang sering terlewat

Parameterized query (`$1`, `$2`) sudah dibahas di Level 2. Dua kasus yang masih sering salah:

### Pencarian dengan `LIKE`

```js
pool.query("SELECT judul FROM buku WHERE judul ILIKE $1", [`%${cari}%`]);
```

Ini aman dari SQL injection, tapi `%` dan `_` di dalam input tetap dianggap wildcard. Percobaan
dengan tiga judul (`Belajar SQL`, `Diskon 50% Akhir Tahun`, `Node_JS Dasar`):

| Kata kunci | Tanpa escape | Dengan escape |
|---|---|---|
| `%` | ketiga judul | hanya `Diskon 50% Akhir Tahun` |
| `_` | ketiga judul | hanya `Node_JS Dasar` |
| `' OR 1=1 --` | - | tidak ada (dianggap teks biasa) |

```js
const escapeLike = (s) => s.replace(/[\\%_]/g, (c) => "\\" + c);
pool.query("SELECT judul FROM buku WHERE judul ILIKE $1", [`%${escapeLike(cari)}%`]);
```

Pada tabel besar, `%` yang tidak di-escape juga bisa membuat query berat.

### Urutan (`ORDER BY`)

Nama kolom tidak bisa dikirim sebagai `$1` (lihat Level 2). Pakai **daftar putih**:

```js
const KOLOM = { judul: "judul", harga: "harga" };
const kolom = KOLOM[req.query.urut] ?? "id";
const arah = req.query.arah === "desc" ? "DESC" : "ASC";
pool.query(`SELECT judul FROM buku ORDER BY ${kolom} ${arah}`);
```

Percobaan dengan `urut=harga; DROP TABLE buku` dan `arah=x`: hasilnya diurutkan berdasarkan `id`
secara menaik, dan tabel tetap utuh. Nilai yang tidak dikenal tidak pernah masuk ke SQL.

## 5. XSS dan CSRF

**XSS** (menyisipkan script ke halaman orang lain) sudah dibahas di
[keamanan frontend](../../../../level-3-frontend-react/materi-teori/06-frontend-performance-security/01-performa-dan-keamanan-frontend/teori.md):
React meng-escape isi `{}`, dan `dangerouslySetInnerHTML` tidak boleh dipakai untuk input pengguna
tanpa dibersihkan.

**CSRF** (*Cross-Site Request Forgery*) memanfaatkan cookie yang dikirim otomatis. Situs jahat
membuat form tersembunyi yang mengirim `POST` ke aplikasimu. Kalau browser ikut mengirim cookie
login, server mengira pengguna sendiri yang mengirimnya.

Percobaan dengan cookie `SameSite=Lax` di situs `b.test`, lalu pengguna membuka situs `a.test`:

| Aksi dari `a.test` ke `b.test` | Cookie ikut? |
|---|---|
| Form tersembunyi `POST /transfer` | **Tidak** (`cookieAda: false`) |
| Pengguna mengklik tautan biasa ke `/me` | Ya (pengguna tetap login saat berpindah situs) |
| Form `POST /transfer` dari `b.test` sendiri | Ya |

Jadi `SameSite=Lax` sudah menahan bentuk CSRF yang paling umum. Lapisan tambahannya:

- `GET` tidak boleh mengubah data, karena tautan biasa tetap membawa cookie `Lax`.
- Kalau terpaksa memakai `SameSite=None` (frontend dan backend di situs berbeda), wajib ada
  perlindungan tambahan: periksa header `Origin` di setiap request yang mengubah data, atau pakai
  CSRF token.
- API yang memakai header `Authorization: Bearer` (bukan cookie) tidak rentan CSRF dengan cara
  ini, karena header itu tidak dikirim otomatis oleh browser.

## 6. Header keamanan dan pembatasan request

```js
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");

app.use(helmet());

const batasLogin = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: { error: { kode: "TERLALU_BANYAK", pesan: "Terlalu banyak percobaan login, coba lagi nanti" } },
});
app.post("/api/auth/login", batasLogin, login);
```

Hasil percobaan (Helmet 8, express-rate-limit 8):

- `X-Powered-By: Express` hilang (tanpa Helmet header ini ada, dan memberi tahu penyerang teknologi
  yang kamu pakai).
- Header yang ditambahkan, di antaranya `Content-Security-Policy`, `Strict-Transport-Security`,
  `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, dan `Referrer-Policy: no-referrer`.
- Tujuh percobaan login berturut-turut: `401 401 401 401 401 429 429`. Percobaan keenam dan
  seterusnya ditolak, dengan header `Retry-After: 900` (detik).

Catatan: penyimpanan bawaan express-rate-limit ada di memori proses. Kalau server di-restart,
hitungannya hilang, dan kalau ada beberapa server, masing-masing menghitung sendiri. Aplikasi besar
memakai penyimpanan bersama seperti Redis.

## 7. Dependensi dan log

- Jalankan `npm audit` secara berkala, dan perbarui library yang punya celah. Periksa nama paket
  sebelum `npm install`, karena ada paket palsu yang namanya mirip paket populer.
- Catat kejadian penting: login gagal, akses yang ditolak (403), validasi yang gagal berulang dari
  alamat yang sama. Jangan catat password atau token.

## Daftar periksa sebelum aplikasi dipamerkan

- [ ] Setiap endpoint yang mengubah data memeriksa login, role, **dan** kepemilikan.
- [ ] Semua input divalidasi di backend dengan skema; isian asing dibuang.
- [ ] Semua query memakai parameter; `LIKE` di-escape; `ORDER BY` memakai daftar putih.
- [ ] Tidak ada `dangerouslySetInnerHTML` untuk input pengguna.
- [ ] Cookie `HttpOnly`, `Secure` di production, `SameSite` ditulis jelas; `GET` tidak mengubah data.
- [ ] Helmet terpasang, CORS memakai daftar origin, login dibatasi.
- [ ] Error tidak membocorkan stack trace atau pesan database.
- [ ] `npm audit` tidak menunjukkan celah tingkat tinggi yang dibiarkan.
- [ ] Tidak ada rahasia di Git atau di frontend.

## Kesalahan umum

- Hanya memvalidasi di frontend.
- Mengira CORS atau rute terlindungi di React sudah mengamankan API.
- Memakai harga, role, atau `user_id` dari body request, bukan dari database atau token.
- Menganggap parameterized query otomatis menyelesaikan `LIKE` dan `ORDER BY`.
- Memasang Helmet dan rate limit tanpa memeriksa bahwa keduanya benar-benar bekerja.

## Ringkasan

- Berpikir seperti penyerang: semua input bisa dipalsukan, coba nilai aneh, coba berulang kali.
- OWASP Top 10:2025 dipimpin oleh Broken Access Control. Periksa kepemilikan di setiap endpoint.
- Validasi skema (Zod) menolak input salah dan membuang isian asing.
- `LIKE` butuh escape, `ORDER BY` butuh daftar putih.
- `SameSite=Lax` menahan CSRF yang umum, asal `GET` tidak mengubah data.
- Helmet dan rate limit adalah lapisan tambahan. Uji bahwa keduanya bekerja.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [04-latihan-security](../../../materi-praktikum/04-latihan-security/TUGAS.md) soal 01–04,
  dan [modul keamanan web](../../../../modul-keamanan-web/README.md) untuk mencoba menyerang server
  yang sengaja dibuat rentan.
- Topik berikutnya: [aplikasi di production](../../07-production-optimization/01-aplikasi-di-production/teori.md).
