# Hash Password dan JWT: Login yang Aman

> Waktu baca: 30 menit. Prasyarat: [Node dan PostgreSQL](../../03-database-sql-postgresql/02-node-dan-postgresql/teori.md).
> Contoh dicek dengan `bcrypt` 6 dan `jsonwebtoken` 9.

## Kenapa ini penting

Hampir setiap aplikasi punya login, dan hampir setiap pewawancara backend bertanya: "kenapa
password harus di-hash?", "apa beda autentikasi dan otorisasi?", "JWT itu apa dan bisa
dipalsukan tidak?". Kesalahan di bagian ini bukan sekadar bug, tapi kebocoran data pengguna.

## Dua pertanyaan yang berbeda

| | Autentikasi (*authentication*) | Otorisasi (*authorization*) |
|---|---|---|
| Pertanyaan | **Kamu siapa?** | **Kamu boleh melakukan ini?** |
| Contoh | Login dengan email dan password | Hanya admin yang boleh menghapus produk |
| Kalau gagal | 401 Unauthorized | 403 Forbidden |

Analogi: satpam mengecek KTP-mu di pintu masuk gedung (autentikasi). Petugas lantai 5 mengecek
apakah namamu ada di daftar peserta rapat (otorisasi).

## Bagian 1: Menyimpan password

### Jangan pernah menyimpan password apa adanya

Kalau database bocor (dan kebocoran database terjadi di perusahaan besar sekalipun), semua
password langsung terbaca. Karena banyak orang memakai password yang sama di banyak situs,
kebocoran di aplikasimu juga membahayakan akun email dan bank mereka.

### Hash, bukan enkripsi

- **Enkripsi** bisa dibuka lagi dengan kunci. Kalau kuncinya ikut bocor, semua password terbuka.
- **Hash** adalah proses satu arah: dari password bisa dihitung hash-nya, tapi dari hash tidak
  bisa dihitung balik password-nya.

Saat login, server tidak "membuka" hash. Server menghitung hash dari password yang diketik,
lalu membandingkannya.

### Kenapa bcrypt, bukan MD5 atau SHA-256?

```javascript
const bcrypt = require("bcrypt");

const hash = await bcrypt.hash("rahasia123", 10);
// "$2b$10$...." (60 karakter)

await bcrypt.compare("rahasia123", hash); // true
await bcrypt.compare("Rahasia123", hash); // false
```

Dua hal yang membuat bcrypt cocok untuk password:

1. **Salt otomatis.** Password yang sama menghasilkan hash yang **berbeda** setiap kali
   di-hash, karena bcrypt menambahkan nilai acak (*salt*) yang ikut disimpan di dalam hash.
   Dengan SHA-256 biasa, password `rahasia123` selalu menghasilkan hash yang sama, sehingga
   penyerang bisa memakai tabel berisi jutaan hash password populer yang sudah dihitung
   sebelumnya.
2. **Sengaja lambat.** Angka `10` adalah *cost*. Setiap naik 1, waktunya kira-kira dua kali
   lipat (cost 12 sekitar empat kali lebih lambat dari cost 10). Untuk satu login, bedanya
   tidak terasa. Untuk penyerang yang mencoba miliaran tebakan, bedanya sangat besar. MD5 dan
   SHA dirancang **cepat**, jadi tidak cocok untuk password.

Karena salt sudah ada di dalam hash, kamu cukup menyimpan satu kolom `password_hash`.

## Bagian 2: Mengingat siapa yang sudah login

HTTP bersifat *stateless*: server tidak ingat permintaan sebelumnya. Setelah login berhasil,
klien harus membawa **bukti** di setiap permintaan berikutnya. Salah satu bentuk bukti yang
populer adalah **JWT** (*JSON Web Token*).

### Analogi: gelang konser

Di pintu masuk, panitia mengecek tiketmu (login), lalu memasang gelang bercap khusus (token).
Selama acara, kamu cukup menunjukkan gelang. Panitia tidak perlu mengecek tiket lagi, hanya
memastikan capnya asli dan belum kedaluwarsa.

### Isi JWT

```javascript
const jwt = require("jsonwebtoken");

const token = jwt.sign(
  { sub: 7, peran: "kasir" },   // payload: data yang dibawa
  process.env.JWT_SECRET,        // kunci rahasia untuk "cap"
  { expiresIn: "1h" },           // kedaluwarsa
);
// eyJhbGciOiJIUzI1NiIs....eyJzdWIiOjcsInBlcmFuIj....tanda-tangan
```

Token terdiri dari tiga bagian yang dipisah titik:

| Bagian | Isi (hasil nyata) | Catatan |
|---|---|---|
| Header | `{ alg: "HS256", typ: "JWT" }` | Cara tanda tangan dibuat |
| Payload | `{ sub: 7, peran: "kasir", iat: ..., exp: ... }` | `iat` = dibuat, `exp` = kedaluwarsa |
| Signature | (deretan acak) | Tanda tangan dari header + payload + kunci rahasia |

**Penting:** header dan payload hanya dikodekan (*base64url*), **tidak dienkripsi**. Siapa pun
yang memegang token bisa membaca isinya. Jangan pernah menaruh password, nomor rekening, atau data
rahasia di payload.

### Kenapa tidak bisa dipalsukan?

Kalau seseorang mengubah payload menjadi `peran: "admin"`, tanda tangannya tidak lagi cocok,
karena tanda tangan hanya bisa dibuat ulang dengan kunci rahasia yang hanya diketahui server:

```javascript
jwt.verify(tokenYangDiubah, process.env.JWT_SECRET);
// JsonWebTokenError: invalid signature
```

Hasil `verify` lainnya:

| Kasus | Error |
|---|---|
| Payload diubah, atau kunci berbeda | `JsonWebTokenError: invalid signature` |
| Sudah lewat `exp` | `TokenExpiredError: jwt expired` |
| Bukan token sama sekali | `JsonWebTokenError: jwt malformed` |

Keamanan JWT bergantung sepenuhnya pada `JWT_SECRET`: panjang, acak, disimpan di `.env`, dan
tidak pernah masuk Git. Bedakan juga `jwt.decode` (hanya membaca, **tanpa** memeriksa tanda
tangan) dengan `jwt.verify` (membaca **dan** memeriksa). Untuk keputusan keamanan, selalu
`verify`.

## Alur lengkap

```text
REGISTER  POST /api/auth/register {email, password}
          → validasi → bcrypt.hash → INSERT users (email, password_hash) → 201

LOGIN     POST /api/auth/login {email, password}
          → SELECT user berdasarkan email
          → tidak ada? → 401 "Email atau password salah"
          → bcrypt.compare salah? → 401 "Email atau password salah"
          → jwt.sign({ sub: user.id, peran: user.peran }) → 200 { token }

REQUEST   GET /api/pesanan-saya
          Header: Authorization: Bearer <token>
          → middleware: jwt.verify → req.user = { id, peran } → handler
```

Pesan login dibuat **sama** untuk email yang tidak terdaftar dan password yang salah. Kalau
pesannya berbeda ("email tidak ditemukan"), penyerang bisa mengecek email siapa saja yang
terdaftar.

## Middleware autentikasi

```javascript
const jwt = require("jsonwebtoken");

function wajibLogin(req, res, next) {
  const header = req.headers.authorization ?? "";
  const [jenis, token] = header.split(" ");

  if (jenis !== "Bearer" || !token) {
    return res.status(401).json({ pesan: "Silakan login terlebih dahulu" });
  }

  try {
    const isi = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: isi.sub, peran: isi.peran };
    next();
  } catch {
    return res.status(401).json({ pesan: "Sesi tidak valid atau sudah berakhir" });
  }
}

function wajibPeran(...peranDiizinkan) {
  return (req, res, next) => {
    if (!peranDiizinkan.includes(req.user?.peran)) {
      return res.status(403).json({ pesan: "Kamu tidak punya akses" });
    }
    next();
  };
}

app.get("/api/pesanan-saya", wajibLogin, daftarPesananSaya);
app.delete("/api/produk/:id", wajibLogin, wajibPeran("admin"), hapusProduk);
```

`wajibPeran` adalah fungsi yang mengembalikan middleware: pola fungsi pabrik dan closure dari
[topik callback](../../../../level-1-dasar-web/materi-teori/03-javascript-fundamental/07-callback-dan-higher-order/teori.md).

### Otorisasi kepemilikan

Peran saja tidak cukup. Pelanggan A tidak boleh melihat pesanan pelanggan B hanya dengan mengganti
angka di URL (`/api/pesanan/12` → `/api/pesanan/13`). Selalu periksa pemiliknya di query:

```sql
SELECT * FROM pesanan WHERE id = $1 AND pelanggan_id = $2
```

dengan `$2` diisi `req.user.id`, **bukan** id yang dikirim klien. Celah ini disebut **IDOR**
(*Insecure Direct Object Reference*) dan termasuk yang paling sering ditemukan di aplikasi nyata.

## Kesalahan umum

- **Menyimpan password apa adanya**, atau dengan MD5/SHA tanpa salt.
- **Pesan login yang membedakan** email tidak terdaftar dan password salah.
- **Data rahasia di payload JWT.**
- **`jwt.decode` untuk mengecek login** alih-alih `jwt.verify`.
- **`JWT_SECRET` pendek, ditulis di kode, atau masuk Git.**
- **Token tanpa `expiresIn`**: kalau bocor, berlaku selamanya.
- **Hanya mengecek login, tidak mengecek pemilik data** (IDOR).
- **Mempercayai id user dari body** alih-alih dari token.

## Ringkasan

- Autentikasi = siapa kamu (401); otorisasi = boleh atau tidak (403).
- Password: `bcrypt.hash` saat daftar, `bcrypt.compare` saat login. Salt otomatis, sengaja lambat.
- JWT = header.payload.signature. Isinya terbaca siapa saja, tapi tidak bisa diubah tanpa kunci.
- `jwt.verify` di middleware; `req.user` diisi dari token.
- Selalu cek kepemilikan data dengan id dari token.

## Lanjut

- Praktikum: [password hashing](../../../materi-praktikum/04-latihan-auth/soal/01-password-hashing.md),
  [JWT dan token](../../../materi-praktikum/04-latihan-auth/soal/02-jwt-dan-token.md),
  [login dan register API](../../../materi-praktikum/04-latihan-auth/soal/03-login-dan-register-api.md),
  dan [auth middleware](../../../materi-praktikum/04-latihan-auth/soal/04-auth-middleware.md).
- Lanjutan di Fase 5: penyimpanan token di browser, cookie, dan CORS di
  [Level 4](../../../../level-4-fullstack-integrasi/materi-teori/02-cors-cookies/README.md).
