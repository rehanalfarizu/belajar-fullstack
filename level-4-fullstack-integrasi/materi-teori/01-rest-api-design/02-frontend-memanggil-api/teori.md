# Frontend Memanggil API: fetch, axios, dan Satu Pintu untuk Semua Request

> Waktu baca: 20 menit. Prasyarat: [async dan await](../../../../level-1-dasar-web/materi-teori/03-javascript-fundamental/08-async-dan-await/teori.md),
> [useEffect dan mengambil data](../../../../level-3-frontend-react/materi-teori/02-react-hooks/02-useeffect-dan-mengambil-data/teori.md),
> dan [kontrak API](../01-kontrak-api-dan-format-response/teori.md).

## Kenapa ini penting

Di topik `useEffect` kamu sudah memanggil `fetch` dari komponen. Pada aplikasi sungguhan ada
puluhan panggilan, dan semuanya perlu hal yang sama: alamat server, header JSON, cookie atau token,
penanganan error, dan pesan saat server mati. Kalau semua itu ditulis ulang di setiap komponen,
satu perubahan (misalnya alamat server saat deploy) berarti mengubah puluhan file.

Solusinya: **satu pintu** untuk semua request, yaitu satu modul klien API.

## Analogi: resepsionis kantor

Tamu tidak langsung masuk ke ruangan mana saja. Semua lewat resepsionis, yang tahu alamat setiap
ruangan, memeriksa kartu tamu, dan memberi tahu dengan jelas kalau orang yang dicari sedang tidak
ada. Kalau ada aturan baru, cukup resepsionis yang diberi tahu.

## 1. Tiga jebakan `fetch`

### Jebakan 1: body harus diubah ke teks, dan header harus disebut

Hasil percobaan mengirim `{ nama: "Budi" }` ke server yang memantul balik apa yang diterimanya:

| Cara | Content-Type yang diterima server | Body yang diterima |
|---|---|---|
| `body: { nama: "Budi" }` | `text/plain;charset=UTF-8` | `"[object Object]"` |
| `body: JSON.stringify(...)` tanpa header | `text/plain;charset=UTF-8` | teks JSON |
| `JSON.stringify(...)` + header `Content-Type: application/json` | `application/json` | teks JSON |
| `axios.post(url, { nama: "Budi" })` | `application/json` | teks JSON |

Kenapa baris kedua juga salah? `express.json()` hanya membaca body dengan `Content-Type`
`application/json`. Body bertipe `text/plain` diabaikan, sehingga `req.body` kosong dan validasi
menolak semua isian, padahal data sudah dikirim. Ini salah satu bug yang paling sering membuat
pemula bingung.

### Jebakan 2: 404 dan 500 bukan error bagi `fetch`

```js
const res = await fetch("/api/v1/buku/99");
console.log(res.ok, res.status); // false 404, dan tidak ada error yang dilempar
```

`fetch` hanya gagal kalau server tidak bisa dihubungi sama sekali. Status 4xx dan 5xx dianggap
"berhasil mendapat jawaban". Kamu yang harus memeriksa `res.ok`.

### Jebakan 3: cookie tidak ikut ke server lain

Kalau frontend dan backend beda origin (misalnya `localhost:5173` dan `localhost:4000`), `fetch`
tidak mengirim dan tidak menyimpan cookie kecuali diberi `credentials: "include"`. Detailnya ada
di [topik CORS dan cookie](../../02-cors-cookies/01-cors-dan-cookie/teori.md).

## 2. fetch atau axios?

| | `fetch` | `axios` |
|---|---|---|
| Pemasangan | Bawaan browser dan Node 18+ | `npm install axios` |
| Mengirim JSON | `JSON.stringify` + header manual | Otomatis dari objek |
| Membaca JSON | `await res.json()` | Sudah ada di `res.data` |
| Status 4xx/5xx | Tidak melempar error, cek `res.ok` | Melempar error, data ada di `err.response` |
| Cookie lintas origin | `credentials: "include"` | `withCredentials: true` |
| Interceptor | Tidak ada, buat fungsi pembungkus sendiri | Ada (`interceptors.request` dan `.response`) |
| Timeout | Dengan `AbortSignal.timeout(ms)` | Opsi `timeout` |

Dengan axios, 404 langsung menjadi error:

```js
try {
  await axios.get("http://localhost:4000/api/v1/buku/99");
} catch (err) {
  console.log(err.message);           // Request failed with status code 404
  console.log(err.response.status);   // 404
  console.log(err.response.data);     // { error: { kode: ..., pesan: ... } }
}
```

Keduanya sama-sama dipakai di industri. Yang penting kamu paham perbedaannya dan **membungkusnya**
di satu tempat, bukan memanggilnya langsung dari setiap komponen.

## 3. Satu pintu dengan fetch

Simpan di `src/lib/api.js`:

```js
const BASE_URL = import.meta.env.VITE_API_URL; // misalnya http://localhost:4000/api/v1

export class ApiError extends Error {
  constructor(status, kode, pesan) {
    super(pesan);
    this.status = status;
    this.kode = kode;
  }
}

export async function request(path, { method = "GET", body } = {}) {
  let res;
  try {
    res = await fetch(BASE_URL + path, {
      method,
      headers: body ? { "Content-Type": "application/json" } : {},
      body: body ? JSON.stringify(body) : undefined,
      credentials: "include",
    });
  } catch {
    throw new ApiError(0, "JARINGAN", "Tidak bisa terhubung ke server");
  }
  if (res.status === 204) return null;
  const isi = await res.json().catch(() => null); // jaga-jaga kalau jawabannya bukan JSON
  if (!res.ok) {
    throw new ApiError(
      res.status,
      isi?.error?.kode ?? "TIDAK_DIKENAL",
      isi?.error?.pesan ?? "Terjadi kesalahan",
    );
  }
  return isi.data;
}
```

Hasil saat dicoba:

| Keadaan | Hasil `request()` |
|---|---|
| `GET /buku/1` berhasil | `{ id: 1, judul: "Belajar SQL" }` (langsung isi `data`) |
| `GET /buku/9` tidak ada | melempar `ApiError` status 404, kode `BUKU_TIDAK_DITEMUKAN` |
| `DELETE` berhasil (204) | `null` |
| Server membalas 502 berupa HTML | melempar `ApiError` 502, kode `TIDAK_DIKENAL` |
| Server mati | melempar `ApiError` 0, kode `JARINGAN` |

Komponen sekarang hanya peduli pada data dan pesan:

```jsx
useEffect(() => {
  request(`/buku/${id}`)
    .then(setBuku)
    .catch((err) => {
      if (err.kode === "BUKU_TIDAK_DITEMUKAN") setPesan("Buku ini sudah tidak tersedia");
      else setPesan(err.message);
    });
}, [id]);
```

(Pola lengkap dengan status loading, cleanup, dan error ada di topik `useEffect`.)

## 4. Satu pintu dengan axios

```js
import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  timeout: 10000,
});

// dijalankan sebelum setiap request
api.interceptors.request.use((config) => {
  // misalnya menambah header Authorization (lihat topik auth fullstack)
  return config;
});

// dijalankan setelah setiap response
api.interceptors.response.use(
  (res) => res,
  (err) => {
    // misalnya: 401 -> coba refresh token, server mati -> pesan jaringan
    return Promise.reject(err);
  },
);
```

Interceptor adalah "resepsionis" versi axios. Pemakaiannya ada di
[auth fullstack](../../03-auth-fullstack/01-alur-login-fullstack/teori.md).

## 5. Alamat server dari variabel lingkungan

Alamat API berbeda antara laptop dan production, jadi jangan ditulis langsung di kode:

```
# .env.development
VITE_API_URL=http://localhost:4000/api/v1

# .env.production
VITE_API_URL=https://api-tokobuku.onrender.com/api/v1
```

Hanya variabel berawalan `VITE_` yang bisa dibaca kode frontend, dan nilainya **ditanam ke file
hasil build**. Jadi jangan pernah menaruh rahasia di sana. Detailnya ada di
[topik deployment](../../05-deployment/01-dari-laptop-ke-internet/teori.md).

## Kesalahan umum

- Lupa `JSON.stringify` atau header `Content-Type`, lalu bingung kenapa `req.body` kosong.
- Menganggap `fetch` melempar error untuk 404 dan 500.
- Alamat `http://localhost:4000` tersebar di banyak komponen, sehingga lupa diganti saat deploy.
- Menampilkan `err.message` axios mentah ("Request failed with status code 409") ke pengguna,
  padahal pesan yang jelas ada di `err.response.data`.
- Tidak menangani server mati, sehingga halaman berputar terus tanpa pesan.

## Ringkasan

- Semua request lewat satu modul: alamat server, header, cookie, dan error diatur di satu tempat.
- `fetch` butuh `JSON.stringify`, header `Content-Type`, dan pemeriksaan `res.ok`.
- `axios` mengurus JSON dan melempar error untuk 4xx/5xx; datanya ada di `err.response.data`.
- Ubah semua kegagalan (status, server mati, response bukan JSON) menjadi satu bentuk error.
- Alamat API diambil dari `VITE_API_URL`, bukan ditulis di kode.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [01-latihan-fullstack](../../../materi-praktikum/01-latihan-fullstack/TUGAS.md) soal 03.
- Topik berikutnya: [CORS dan cookie](../../02-cors-cookies/01-cors-dan-cookie/teori.md).
