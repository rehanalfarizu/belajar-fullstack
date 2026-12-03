# CORS dan Cookie: Kenapa Browser Menolak Request-mu

> Waktu baca: 25 menit. Prasyarat: [frontend memanggil API](../../01-rest-api-design/02-frontend-memanggil-api/teori.md).

## Kenapa ini penting

Hampir semua orang yang pertama kali menyambungkan React ke Express bertemu pesan merah ini:

```
Access to fetch at 'http://localhost:4001/...' from origin 'http://localhost:3001' has been
blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.
```

Reaksi pertama biasanya memasang `cors()` tanpa pengaturan atau `origin: "*"`, lalu masalah
berikutnya muncul saat login memakai cookie. Topik ini menjelaskan apa yang sebenarnya terjadi,
supaya kamu bisa memperbaikinya dengan sengaja, bukan dengan menebak.

Semua pesan dan hasil di topik ini berasal dari percobaan nyata di Chromium, dengan frontend di
port 3001 dan backend Express di port 4001.

## Analogi: satpam kompleks

Browser seperti satpam yang menjaga warga (pengguna). Halaman dari kompleks A boleh mengirim surat
ke kompleks B, tapi satpam tidak akan menyerahkan **balasannya** ke warga kecuali kompleks B
menulis "boleh diberikan ke warga kompleks A". Tulisan izin itu adalah header CORS.

Satpam ini ada di **browser**. Postman dan curl tidak punya satpam, karena itu request yang
berhasil di Postman bisa gagal di browser.

## 1. Origin: skema + host + port

Dua alamat disebut **satu origin** hanya kalau ketiganya sama persis.

| Halaman | Request ke | Satu origin? |
|---|---|---|
| `http://localhost:3001` | `http://localhost:3001/api` | Ya |
| `http://localhost:3001` | `http://localhost:4001/api` | Tidak, port beda |
| `http://localhost:3001` | `http://127.0.0.1:3001/api` | Tidak, host beda |
| `http://tokobuku.com` | `https://tokobuku.com/api` | Tidak, skema beda |

Baris ketiga sering menjebak. Dalam percobaan, backend yang mengizinkan `http://localhost:3001`
**menolak** halaman yang dibuka lewat `http://127.0.0.1:3001`.

Aturan dasar browser (**Same-Origin Policy**): JavaScript boleh membaca jawaban hanya dari origin
yang sama. **CORS** adalah cara server memberi pengecualian.

## 2. Apa yang sebenarnya terjadi

### Request sederhana: sampai ke server, jawabannya ditahan

`GET` dari port 3001 ke backend port 4001 tanpa CORS:

- Di frontend: `TypeError: Failed to fetch`.
- Di log server: `GET /nocors/data origin=http://localhost:3001`. **Request-nya sampai dan
  dijalankan.**

Browser tidak mencegah request terkirim. Browser hanya mencegah JavaScript **membaca** jawabannya.
Karena itu, CORS **bukan** pengaman backend. Ia melindungi pengguna di browser, bukan servermu.

### Request "tidak sederhana": ada preflight

Untuk `POST` dengan `Content-Type: application/json`, `PUT`, `DELETE`, atau header khusus seperti
`Authorization`, browser lebih dulu mengirim request **`OPTIONS`** untuk bertanya izin. Ini disebut
*preflight*.

Dalam percobaan, log server hanya berisi `OPTIONS /nocors/data`. `POST`-nya **tidak pernah
dikirim**, karena preflight tidak mendapat izin. Pesan di console:

```
Response to preflight request doesn't pass access control check:
No 'Access-Control-Allow-Origin' header is present on the requested resource.
```

Kalau di tab Network kamu melihat `OPTIONS` sebelum request utamanya, sekarang kamu tahu
alasannya.

## 3. Memasang CORS di Express

```js
const cors = require("cors");

app.use(cors({
  origin: ["http://localhost:5173", "https://tokobuku.vercel.app"], // daftar yang diizinkan
  credentials: true, // izinkan cookie
}));
```

Paket `cors` menjawab preflight `OPTIONS` secara otomatis dan menambah header izin di setiap
jawaban. Pasang **sebelum** route.

Daftar origin sebaiknya dibaca dari variabel lingkungan, supaya alamat production bisa diatur
tanpa mengubah kode:

```js
const daftarOrigin = process.env.CORS_ORIGIN.split(","); // "http://localhost:5173,https://..."
app.use(cors({ origin: daftarOrigin, credentials: true }));
```

### Kenapa bukan `origin: "*"`?

Bintang artinya "semua origin boleh membaca jawaban". Untuk API publik tanpa login (misalnya data
cuaca), itu wajar. Untuk API dengan cookie, browser sendiri menolaknya:

```
The value of the 'Access-Control-Allow-Origin' header in the response must not be the wildcard
'*' when the request's credentials mode is 'include'.
```

Dalam percobaan, request yang sama tanpa cookie lolos (200), dan dengan `credentials: "include"`
gagal.

## 4. Cookie

Cookie adalah data kecil yang disimpan browser untuk satu situs, lalu **dikirim otomatis** di
setiap request ke situs itu. Server memasangnya lewat header `Set-Cookie`:

```js
res.cookie("sesi", token, {
  httpOnly: true,               // tidak bisa dibaca JavaScript
  secure: true,                 // hanya lewat HTTPS
  sameSite: "lax",              // aturan pengiriman lintas situs
  maxAge: 7 * 24 * 60 * 60 * 1000,
});
```

| Atribut | Artinya | Kenapa penting |
|---|---|---|
| `HttpOnly` | `document.cookie` tidak bisa melihatnya | Kalau ada celah XSS, token tidak bisa dicuri lewat JavaScript |
| `Secure` | Hanya dikirim lewat HTTPS | Tidak bisa diintip di jaringan |
| `SameSite` | Kapan cookie ikut di request dari situs lain | Perlindungan dari CSRF |
| `Max-Age` / `Expires` | Kapan cookie dihapus | Tanpa ini, cookie hilang saat browser ditutup |
| `Path` | URL mana yang menerima cookie | Misalnya refresh token hanya untuk `/api/auth` |

Dalam percobaan, setelah login berhasil, server menerima `cookie=sesi=abc123`, sedangkan
`document.cookie` di halaman bernilai `""`. Cookie ada, tapi JavaScript tidak bisa membacanya.

### Cookie lintas origin butuh dua sisi

Frontend dan backend beda port berarti beda origin. Agar cookie dipakai, **keduanya** harus
setuju:

- Backend: `cors({ origin: <origin frontend>, credentials: true })`.
- Frontend: `fetch(url, { credentials: "include" })` atau axios `withCredentials: true`, di
  **setiap** request, termasuk request login.

Hasil percobaan:

| Request login | Request `/me` | Hasil |
|---|---|---|
| tanpa `credentials` | tanpa `credentials` | 401. Cookie dari jawaban login tidak disimpan sama sekali |
| dengan `credentials: "include"` | dengan `credentials: "include"` | 200 `{ user: "budi" }` |

## 5. Situs (site) berbeda dengan origin

Untuk `SameSite`, yang dibandingkan adalah **situs**, yaitu domain utamanya. Port tidak dihitung.

| Frontend | Backend | Origin sama? | Situs sama? |
|---|---|---|---|
| `localhost:5173` | `localhost:4000` | Tidak | Ya |
| `app.tokobuku.com` | `api.tokobuku.com` | Tidak | Ya |
| `tokobuku.vercel.app` | `tokobuku-api.onrender.com` | Tidak | **Tidak** |

Nilai `SameSite`:

- **`Strict`**: hanya dikirim kalau request berasal dari situs yang sama.
- **`Lax`** (dipakai Chrome kalau atribut ini tidak ditulis, tapi browser lain bisa berbeda, jadi
  selalu tulis secara eksplisit): seperti Strict, tapi tetap dikirim saat pengguna **mengklik
  tautan** ke situsmu. Tidak dikirim untuk `POST`, `fetch`, atau gambar dari situs lain.
- **`None`**: selalu dikirim, tapi **wajib** `Secure` (HTTPS).

Percobaan dengan dua situs berbeda (`a.test` sebagai frontend dan `b.test` sebagai backend):

- Cookie `Lax` yang dipasang lewat `fetch` dari `a.test` **tidak disimpan**, sehingga `/me` tetap 401.
- Cookie `SameSite=None` tanpa `Secure` juga **ditolak** browser.

Pelajaran untuk deployment: kalau frontend di `vercel.app` dan backend di `onrender.com`, cookie
login hanya bisa bekerja dengan `SameSite=None; Secure`. Itu pun bisa diblokir oleh browser yang
membatasi *third-party cookie* (misalnya Safari). Solusi yang lebih tenang:

1. Taruh keduanya di satu domain milikmu (`app.tokobuku.com` dan `api.tokobuku.com`), atau
2. Buat frontend meneruskan `/api` ke backend (*rewrite/proxy*), sehingga dari sisi browser semua
   request ke origin yang sama.

Saat pengembangan, proxy Vite melakukan hal yang sama:

```js
// vite.config.js
export default {
  server: { proxy: { "/api": "http://localhost:4000" } },
};
```

Frontend cukup memanggil `/api/...`, dan CORS tidak terlibat sama sekali.

## 6. localStorage atau cookie `httpOnly`?

| | `localStorage` + header `Authorization` | Cookie `httpOnly` |
|---|---|---|
| Bisa dibaca JavaScript | Ya, jadi bisa dicuri lewat XSS | Tidak |
| Dikirim otomatis | Tidak, ditambahkan manual | Ya, jadi perlu perlindungan CSRF |
| Lintas situs | Mudah | Perlu `SameSite=None; Secure` atau satu domain |
| Pengaturan | Sederhana | CORS, credentials, atribut cookie |

Tidak ada pilihan yang sempurna. Yang dinilai pewawancara adalah apakah kamu bisa menjelaskan
risiko pilihanmu. Perlindungan CSRF dibahas di
[topik keamanan](../../../../../cybersecurity/web/01-berpikir-seperti-penyerang/teori.md).

## Cara membaca error CORS

1. Buka tab **Console** dan baca pesannya sampai habis. Pesannya biasanya menyebut penyebabnya.
2. Buka tab **Network**. Ada `OPTIONS`? Lihat status dan header jawabannya.
3. Periksa origin di pesan error. `localhost` dan `127.0.0.1` berbeda, `http` dan `https` berbeda.
4. Periksa juga log backend. Kalau backend crash, tidak berjalan, atau `cors()` dipasang setelah
   route yang error, browser juga menampilkan `Failed to fetch` atau pesan CORS, padahal
   penyebabnya di server.

## Kesalahan umum

- Mengira CORS melindungi backend. Request tetap sampai, dan Postman tidak peduli CORS.
- `origin: "*"` bersama cookie.
- Memasang `credentials: "include"` di request lain, tapi lupa di request login.
- Mencampur `localhost` dan `127.0.0.1`.
- Frontend dan backend di dua situs berbeda, lalu heran kenapa cookie hilang di production.

## Ringkasan

- Origin = skema + host + port. Situs = domain utama, tanpa port.
- Browser tetap mengirim request sederhana tapi menahan jawabannya. Untuk request lain, preflight
  `OPTIONS` dikirim lebih dulu.
- CORS diatur di backend, dengan daftar origin yang jelas. Bintang tidak bisa dipakai bersama cookie.
- Cookie lintas origin butuh `credentials: true` di backend dan `credentials: "include"` di frontend.
- `HttpOnly`, `Secure`, dan `SameSite` menentukan keamanan cookie. Di production, usahakan frontend
  dan backend berada di situs yang sama.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [02-latihan-auth](../../../../../../labs/backend/integrasi/02-latihan-auth/TUGAS.md) soal 05 dan
  [03-latihan-auth-fullstack](../../../../../../labs/backend/integrasi/03-latihan-auth-fullstack/TUGAS.md).
- Topik berikutnya: [alur login fullstack](../../03-auth-fullstack/01-alur-login-fullstack/teori.md).
