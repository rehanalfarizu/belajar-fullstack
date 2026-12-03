# Bab 10. Autentikasi: Password, JWT, dan Cookie

> Prasyarat: [Bab 9](../bab-09-node-dan-postgresql/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

**Autentikasi** menjawab "kamu siapa?". **Otorisasi** (bab 11) menjawab "kamu boleh apa?". Bab ini tentang
yang pertama: mendaftar, login, dan mengenali pengguna di request berikutnya.

Tabel `pengguna` sudah ada di database latihan (jalankan `npm run seed` kalau belum). Akun yang tersedia:

| Email | Password | Peran |
|---|---|---|
| `petugas@perpus.test` | `petugas123` | petugas |
| `sari@perpus.test` | `sari12345` | anggota (Sari Wulandari) |
| `dodi@perpus.test` | `dodi12345` | anggota (Dodi Pratama) |

## 10.1 Password tidak pernah disimpan

Kalau database bocor (dan itu sering terjadi), password asli tidak boleh ikut bocor. Yang disimpan adalah
**hash**: hasil fungsi satu arah. Dari password mudah menghitung hash-nya, tapi dari hash hampir mustahil
mendapatkan password-nya.

Kode: `contoh/password.mjs`

```js
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(scrypt);

export async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = await scryptAsync(password, salt, 64);
  return `${salt}:${hash.toString("hex")}`;
}

export async function cocokkanPassword(password, tersimpan) {
  const [salt, hashHex] = String(tersimpan).split(":");
  if (!salt || !hashHex || hashHex.length !== 128) return false;
  const hash = await scryptAsync(password, salt, 64);
  return timingSafeEqual(hash, Buffer.from(hashHex, "hex"));
}
```

Kode: `contoh/01-hash.mjs`

```js
import { hashPassword, cocokkanPassword } from "./password.mjs";

const a = await hashPassword("rahasia123");
const b = await hashPassword("rahasia123");
console.log(a.slice(0, 50) + "...");
console.log(b.slice(0, 50) + "...");
console.log("Sama?", a === b);

console.log("Password benar:", await cocokkanPassword("rahasia123", a));
console.log("Password salah:", await cocokkanPassword("rahasia124", a));
```

### Hasilnya

```
(acak)....a7392dfc3ed7afa2:eb5f6781d272816e7...
(acak)....36905be2fbcf30c2:2e68c3cd7db05982c...
Sama? false
Password benar: true
Password salah: false
```

(16 karakter awal ditutup karena berbeda setiap dijalankan.)

| Bagian | Kenapa |
|---|---|
| `scrypt` | Fungsi hash yang **sengaja lambat** dan butuh banyak memori, sehingga menebak jutaan password jadi mahal. `sha256` terlalu cepat untuk password. Alternatif lain yang juga baik: `bcrypt`, `argon2`. |
| **Salt** acak | Dua orang dengan password sama tetap punya hash berbeda, jadi penyerang tidak bisa memakai tabel hash siap pakai |
| `"salt:hash"` | Salt disimpan bersama hash, karena dibutuhkan lagi saat mencocokkan |
| `timingSafeEqual` | Membandingkan dengan waktu yang selalu sama. `===` berhenti di karakter pertama yang beda, dan selisih waktunya bisa diukur penyerang. |
| `promisify(scrypt)` | Versi async. `scryptSync` memblokir server: selama menghitung, request lain menunggu. |

## 10.2 Token: JWT

HTTP tidak punya ingatan. Setelah login berhasil, request berikutnya harus membawa bukti bahwa "aku sudah
login sebagai pengguna 2". Bukti itu berupa **token**. Yang paling umum adalah **JWT** (*JSON Web Token*).

Kode: `contoh/02-jwt.mjs`

```js
import jwt from "jsonwebtoken";

const RAHASIA = "rahasia-contoh-yang-panjang-sekali";

const token = jwt.sign({ sub: "2", peran: "anggota" }, RAHASIA, { algorithm: "HS256", expiresIn: "2h" });
console.log("Token:", token.slice(0, 40) + "...");
console.log("Bagian:", token.split(".").length);

// Isi token BISA dibaca siapa saja, tanpa rahasia
const isi = JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString());
console.log("Isi:", { sub: isi.sub, peran: isi.peran });

// Tapi TIDAK bisa diubah tanpa ketahuan
console.log("Asli:", jwt.verify(token, RAHASIA, { algorithms: ["HS256"] }).peran);
const [kepala, , tanda] = token.split(".");
const isiPalsu = Buffer.from(JSON.stringify({ ...isi, peran: "petugas" })).toString("base64url");
try {
  jwt.verify(`${kepala}.${isiPalsu}.${tanda}`, RAHASIA, { algorithms: ["HS256"] });
} catch (error) {
  console.log("Dipalsukan:", error.name, "-", error.message);
}

const kedaluwarsa = jwt.sign({ sub: "2" }, RAHASIA, { algorithm: "HS256", expiresIn: -10 });
try {
  jwt.verify(kedaluwarsa, RAHASIA, { algorithms: ["HS256"] });
} catch (error) {
  console.log("Kedaluwarsa:", error.name);
}
```

### Hasilnya

```
Token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ...
Bagian: 3
Isi: { sub: '2', peran: 'anggota' }
Asli: anggota
Dipalsukan: JsonWebTokenError - invalid signature
Kedaluwarsa: TokenExpiredError
```

JWT terdiri dari tiga bagian dipisah titik: `kepala.isi.tanda-tangan`. Tanda tangan dihitung dari isi dan
**rahasia server** (`JWT_SECRET`). Akibatnya:

- Isi bisa dibaca siapa saja. **Jangan pernah** taruh password atau data rahasia di dalamnya.
- Isi tidak bisa diubah. Mengganti `peran` menjadi `petugas` membuat tanda tangan tidak cocok.
- `expiresIn` membatasi umur token. Token yang dicuri hanya berguna sampai kedaluwarsa.
- `sub` (*subject*) adalah nama baku untuk "token ini milik siapa".
- `algorithm` saat `sign` dan `algorithms` saat `verify` dipatok ke `HS256`. Kepala token ditulis oleh
  pengirim, jadi server tidak boleh percaya algoritma yang tertulis di sana. Tanpa patokan ini, beberapa
  pustaka pernah bisa ditipu dengan token berkepala `"alg": "none"` atau algoritma lain.

## 10.3 Login dengan cookie HttpOnly

Kode: `contoh/app.mjs`

```js
import express from "express";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import { pool } from "./db.mjs";
import { cocokkanPassword } from "./password.mjs";

export const app = express();
app.use(express.json());
app.use(cookieParser());

const DUA_JAM = 2 * 60 * 60 * 1000;

app.post("/auth/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  const { rows: [p] } = await pool.query(
    "SELECT id, nama, peran, hash_password FROM pengguna WHERE email = $1",
    [String(email ?? "").toLowerCase()],
  );
  if (!p || !(await cocokkanPassword(String(password ?? ""), p.hash_password))) {
    return res.status(401).json({ error: "Email atau password salah" });
  }
  const token = jwt.sign({ sub: String(p.id), peran: p.peran }, process.env.JWT_SECRET, { algorithm: "HS256", expiresIn: "2h" });
  res.cookie("token", token, {
    httpOnly: true,                                   // tidak bisa dibaca JavaScript di browser
    sameSite: "lax",                                  // tidak dikirim dari form situs lain
    secure: process.env.NODE_ENV === "production",    // hanya lewat HTTPS di server sungguhan
    maxAge: DUA_JAM,
  });
  res.json({ id: p.id, nama: p.nama, peran: p.peran });
});

function wajibLogin(req, res, next) {
  try {
    const isi = jwt.verify(req.cookies.token ?? "", process.env.JWT_SECRET, { algorithms: ["HS256"] });
    req.pengguna = { id: Number(isi.sub), peran: isi.peran };
    next();
  } catch {
    res.status(401).json({ error: "Belum login" });
  }
}

app.get("/auth/saya", wajibLogin, (req, res) => {
  res.json(req.pengguna);
});

app.post("/auth/logout", (req, res) => {
  res.clearCookie("token");
  res.status(204).end();
});
```

Jalankan dari folder `lessons/06-backend/nodejs`: `node --env-file=.env bab-10-autentikasi/contoh/server.mjs`.

### Hasilnya

`-c` menyimpan cookie dari server ke file, `-b` mengirimkannya kembali, seperti yang dilakukan browser.

```
$ curl -i -c /tmp/kuki -X POST localhost:3000/auth/login -H 'content-type: application/json' -d '{"email":"sari@perpus.test","password":"sari12345"}'
HTTP/1.1 200 OK
Set-Cookie: token=eyJ...; Max-Age=7200; Path=/; HttpOnly; SameSite=Lax
{"id":2,"nama":"Sari Wulandari","peran":"anggota"}

$ curl -b /tmp/kuki localhost:3000/auth/saya
{"id":2,"peran":"anggota"}

$ curl -X POST localhost:3000/auth/login -H 'content-type: application/json' -d '{"email":"sari@perpus.test","password":"salah"}'
{"error":"Email atau password salah"}

$ curl localhost:3000/auth/saya
{"error":"Belum login"}
```

Di mana token disimpan di browser?

| Tempat | Risiko |
|---|---|
| `localStorage` | Bisa dibaca JavaScript. Satu celah XSS (Kelas JavaScript bab 9) = token dicuri. |
| Cookie `HttpOnly` | **Tidak bisa** dibaca JavaScript. Browser mengirimkannya otomatis ke server asalnya. |

Kelas ini memakai cookie `HttpOnly`. Opsi lainnya:

| Opsi | Arti |
|---|---|
| `sameSite: "lax"` | Cookie tidak dikirim saat situs lain mengirim form ke API-mu, sehingga mencegah serangan CSRF |
| `secure: true` | Hanya dikirim lewat HTTPS. Di laptop (`http://localhost`) harus `false`. |
| `maxAge` | Umur cookie dalam milidetik. Samakan dengan umur token. |

Aplikasi HP biasanya tidak memakai cookie, tapi mengirim header `Authorization: Bearer <token>`. Level 3
mendukung keduanya.

## 10.4 Pesan error login

Perhatikan: email tidak terdaftar dan password salah mendapat pesan **yang sama**, "Email atau password
salah". Kalau pesannya berbeda ("Email tidak terdaftar"), penyerang bisa mengumpulkan daftar email yang
terdaftar (*user enumeration*), lalu menebak password-nya.

## Kesalahan umum

- Menyimpan password asli, atau hash tanpa salt, atau memakai `md5`/`sha256` biasa.
- Mengirim kolom `hash_password` di respons (`SELECT *` lalu `res.json(baris)`).
- `JWT_SECRET` pendek, ditulis di kode, atau di-commit.
- Token di `localStorage`.
- Token tanpa `expiresIn`.
- Pesan login yang membedakan email salah dan password salah.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.mjs`). Jalankan dari folder `lessons/06-backend/nodejs`:

```bash
npm run uji -- bab-10-autentikasi/latihan/
```

Kerjakan sampai semua uji lulus. Jangan ubah file `.test.mjs`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Bongkar token

Tidak ada kode, jawab di `latihan/jawaban.md`.

Jalankan `contoh/02-jwt.mjs`. Salin token lengkapnya ke jwt.io dan lihat isinya. Lalu jawab di `jawaban.md`: kalau JWT bisa dibaca siapa saja, kenapa tetap aman dipakai untuk login?

**Selesai kalau:**
- [ ] Bisa menjelaskan beda "bisa dibaca" dan "bisa diubah".

### Level 1: Modul password

File: [`latihan/01-password.mjs`](latihan/01-password.mjs), [`latihan/01-password.test.mjs`](latihan/01-password.test.mjs)

Export `hashPassword(password)` dan `cocokkanPassword(password, tersimpan)`, keduanya **async** (pakai `promisify(scrypt)`), dengan format `salt:hash` (salt 16 byte acak dalam hex, hash 64 byte dalam hex). `cocokkanPassword` mengembalikan `false` (bukan melempar error) kalau `tersimpan` rusak, misalnya `""`, `"abc"`, atau tanpa titik dua. Hash di database latihan dibuat dengan cara ini, jadi fungsimu harus cocok dengan password `sari12345`.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Daftar dan login

File: [`latihan/02-daftar-login.mjs`](latihan/02-daftar-login.mjs), [`latihan/02-daftar-login.test.mjs`](latihan/02-daftar-login.test.mjs)

Export `app` dengan dua rute. `POST /auth/daftar` (body `{ email, nama, password }`; email valid dan disimpan huruf kecil, nama minimal 3, password minimal 8; salah → 400) → 201 `{ id, email, nama, peran }` dengan peran `"anggota"`; email sudah ada → 409 `{ "error": "Email sudah terdaftar" }`. `POST /auth/login` → 200 `{ id, nama, peran }` dan cookie `token` (HttpOnly, SameSite=Lax, umur 2 jam) berisi JWT `{ sub: <id sebagai string>, peran }` yang berlaku 2 jam; gagal → 401 `{ "error": "Email atau password salah" }` untuk email tidak dikenal **dan** password salah. Respons tidak pernah berisi hash. Pakai modul dari Level 1.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Middleware wajibLogin dan sesi

File: [`latihan/03-sesi.mjs`](latihan/03-sesi.mjs), [`latihan/03-sesi.test.mjs`](latihan/03-sesi.test.mjs)

Export `wajibLogin` dan `app`. `wajibLogin` mengambil token dari cookie `token` **atau** header `Authorization: Bearer <token>`, memverifikasi JWT, lalu memuat pengguna dari database (supaya pengguna yang sudah dihapus atau diganti perannya langsung berlaku) dan menyimpan `req.pengguna = { id, nama, peran, anggotaId }`. Respons 401: tanpa token, token palsu, atau pengguna sudah tidak ada → `{ "error": "Belum login" }`; token kedaluwarsa → `{ "error": "Sesi berakhir, silakan login lagi" }`. Rute: `GET /auth/saya` → `req.pengguna`; `POST /auth/logout` → hapus cookie, 204.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- Simpan hash password (scrypt + salt), cocokkan dengan `timingSafeEqual`.
- Setelah login, beri JWT berumur terbatas. Isi JWT terbaca tapi tidak bisa diubah.
- Kirim token lewat cookie `HttpOnly`, `SameSite=Lax`, `Secure` di produksi.
- Pesan login yang sama untuk email dan password salah.

Berikutnya: [Bab 11. Otorisasi](../bab-11-otorisasi/materi.md)
