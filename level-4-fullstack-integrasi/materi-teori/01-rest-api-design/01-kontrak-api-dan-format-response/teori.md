# Kontrak API: URL, Status Code, dan Format Response

> Waktu baca: 20 menit. Prasyarat: [HTTP dan REST](../../../../level-2-backend-nodejs/materi-teori/02-express-rest-api/01-http-dan-rest/teori.md)
> dan [routing Express](../../../../level-2-backend-nodejs/materi-teori/02-express-rest-api/02-express-routing-dan-middleware/teori.md).

## Kenapa ini penting

Di Level 2 kamu membuat API dan mengujinya dengan Postman. Di Level 4, API itu dipakai oleh
frontend, dan di tim nyata sering dikerjakan oleh orang yang berbeda. Supaya keduanya bisa bekerja
bersamaan, mereka perlu **kontrak**: kesepakatan tertulis tentang URL, data yang dikirim, bentuk
jawaban, dan bentuk error.

Kalau kontraknya tidak jelas, frontend harus menebak, dan setiap perubahan kecil di backend bisa
merusak tampilan tanpa ada yang sadar.

## Analogi: menu restoran

Menu memberi tahu pelanggan apa yang bisa dipesan, bagaimana cara memesan, dan apa yang akan
datang. Dapur boleh mengganti cara memasak, asal yang datang ke meja tetap sesuai menu. Kalau
bahan habis, pelayan menyampaikannya dengan cara yang jelas, bukan diam saja.

API juga begitu: URL dan format adalah menunya. Isi backend boleh berubah, kontraknya tidak.

## 1. URL: kata benda, jamak, huruf kecil

URL menunjuk **sumber daya** (resource). Aksinya ditentukan oleh method HTTP.

| Aksi | Method dan URL | Bukan |
|---|---|---|
| Daftar buku | `GET /api/v1/buku` | `GET /api/getAllBuku` |
| Satu buku | `GET /api/v1/buku/12` | `GET /api/buku?id=12&action=detail` |
| Tambah buku | `POST /api/v1/buku` | `POST /api/tambahBuku` |
| Ubah buku | `PUT` atau `PATCH /api/v1/buku/12` | `POST /api/updateBuku/12` |
| Hapus buku | `DELETE /api/v1/buku/12` | `GET /api/hapusBuku/12` |
| Ulasan milik buku 12 | `GET /api/v1/buku/12/ulasan` | `GET /api/ulasanByBuku/12` |

Aturan praktis:

- Huruf kecil, kata dipisah tanda hubung: `/api/v1/kategori-buku`.
- Relasi bersarang cukup satu tingkat. Untuk `/buku/12/ulasan/5/balasan`, lebih baik
  `/ulasan/5/balasan`.
- Pakai `PUT` untuk mengganti seluruh data, `PATCH` untuk mengubah sebagian.
- `GET` tidak boleh mengubah data. Mesin pencari, prefetch browser, dan cache boleh memanggil
  `GET` kapan saja.

### Versi API

Awalan `/api/v1` memberi ruang untuk perubahan besar nanti. Kalau bentuk response harus diubah
dengan cara yang merusak aplikasi lama (misalnya aplikasi mobile yang belum diperbarui pengguna),
buat `/api/v2` dan biarkan `v1` hidup sampai pemakainya pindah.

## 2. Status code yang sering dipakai

| Kode | Arti | Contoh |
|---|---|---|
| 200 OK | Berhasil, ada isi | `GET` berhasil, `PUT` berhasil |
| 201 Created | Data baru dibuat | `POST` berhasil |
| 204 No Content | Berhasil, tanpa isi | `DELETE` berhasil |
| 400 Bad Request | Data yang dikirim salah | Judul kosong, harga negatif |
| 401 Unauthorized | Belum terbukti siapa kamu | Token tidak ada, salah, atau kedaluwarsa |
| 403 Forbidden | Sudah dikenal, tapi tidak boleh | User biasa membuka halaman admin |
| 404 Not Found | Tidak ada | Buku id 99 tidak ada |
| 409 Conflict | Bentrok dengan data yang ada | Email sudah terdaftar |
| 429 Too Many Requests | Terlalu sering | Login gagal berkali-kali |
| 500 Internal Server Error | Salah di server | Bug, database mati |

Bagian yang paling sering tertukar adalah **401 dan 403**. Cara mudah mengingatnya:

- **401**: "Kamu siapa?" Solusinya login (lagi).
- **403**: "Aku tahu kamu siapa, tapi kamu tidak boleh." Login ulang tidak akan membantu.

Perbedaan ini penting untuk frontend: 401 berarti arahkan ke halaman login atau perbarui token,
sedangkan 403 berarti tampilkan "tidak punya akses".

> Catatan: soal `01-latihan-auth/02` meminta 403 untuk token yang tidak sah. Sebagian tim memang
> memakai aturan itu. Yang penting adalah konsisten dan tertulis di kontrak. Kerjakan soal itu
> sesuai checklist-nya, lalu tulis di jurnal kenapa banyak API memilih 401 untuk kasus tersebut.

## 3. Bentuk response yang konsisten

Pilih satu bentuk, lalu pakai di **semua** endpoint. Contoh bentuk yang umum:

```json
// sukses, satu data
{ "data": { "id": 12, "judul": "Belajar SQL", "harga": 50000 } }

// sukses, daftar dengan paginasi
{
  "data": [ { "id": 21, "judul": "Buku 21" } ],
  "meta": { "halaman": 3, "batas": 10, "total": 23, "totalHalaman": 3 }
}

// error
{
  "error": {
    "kode": "VALIDASI_GAGAL",
    "pesan": "Data tidak valid",
    "detail": { "judul": "Judul wajib diisi" }
  }
}
```

Kenapa ada `kode` selain `pesan`? Pesan bisa berubah atau diterjemahkan. Frontend sebaiknya
memutuskan sesuatu berdasarkan `kode` yang tetap, misalnya `if (kode === "EMAIL_SUDAH_ADA")`,
lalu menampilkan `pesan`. `detail` per isian memudahkan frontend menaruh pesan error tepat di
bawah kolom yang salah.

Hal yang **tidak** boleh ada di response: password atau hash-nya, isi error asli dari database,
stack trace, dan data milik pengguna lain.

## 4. Paginasi, filter, dan urutan lewat query string

Daftar yang bisa bertambah tanpa batas wajib dipaginasi. Filter dan urutan juga lewat query string:

```
GET /api/v1/buku?halaman=2&batas=10
GET /api/v1/buku?kategori=novel&hargaMaks=100000
GET /api/v1/buku?urut=harga&arah=desc
GET /api/v1/buku?cari=sql
```

Contoh lengkap di Express, dengan helper error supaya bentuknya selalu sama:

```js
const express = require("express");
const app = express();
app.use(express.json());

const buku = Array.from({ length: 23 }, (_, i) => ({
  id: i + 1, judul: `Buku ${i + 1}`, harga: 10000 + i * 1000,
}));
let idTerakhir = buku.length;

function kirimError(res, status, kode, pesan, detail) {
  return res.status(status).json({ error: { kode, pesan, ...(detail && { detail }) } });
}

app.get("/api/v1/buku", (req, res) => {
  const halaman = Math.max(1, parseInt(req.query.halaman) || 1);
  const batas = Math.min(50, Math.max(1, parseInt(req.query.batas) || 10));
  const mulai = (halaman - 1) * batas;
  res.json({
    data: buku.slice(mulai, mulai + batas),
    meta: { halaman, batas, total: buku.length, totalHalaman: Math.ceil(buku.length / batas) },
  });
});

app.get("/api/v1/buku/:id", (req, res) => {
  const item = buku.find((b) => b.id === Number(req.params.id));
  if (!item) return kirimError(res, 404, "BUKU_TIDAK_DITEMUKAN", "Buku tidak ditemukan");
  res.json({ data: item });
});

app.post("/api/v1/buku", (req, res) => {
  const { judul, harga } = req.body;
  const detail = {};
  if (!judul) detail.judul = "Judul wajib diisi";
  if (!(harga > 0)) detail.harga = "Harga harus lebih dari 0";
  if (Object.keys(detail).length) {
    return kirimError(res, 400, "VALIDASI_GAGAL", "Data tidak valid", detail);
  }
  const baru = { id: ++idTerakhir, judul, harga };
  buku.push(baru);
  res.status(201).json({ data: baru });
});
```

Hasil saat dicoba:

```
GET  /api/v1/buku?halaman=3&batas=10   200  3 data, meta {"halaman":3,"batas":10,"total":23,"totalHalaman":3}
GET  /api/v1/buku?batas=1000&halaman=abc  200  23 data, meta {"halaman":1,"batas":50,...}
GET  /api/v1/buku/99                   404  {"error":{"kode":"BUKU_TIDAK_DITEMUKAN","pesan":"Buku tidak ditemukan"}}
POST /api/v1/buku  {}                   400  {"error":{"kode":"VALIDASI_GAGAL",...,"detail":{"judul":...,"harga":...}}}
POST /api/v1/buku  {judul,harga}        201  {"data":{"id":24,"judul":"Baru","harga":5000}}
```

Perhatikan baris kedua: `batas=1000` dipotong menjadi 50, dan `halaman=abc` menjadi 1. Jangan
pernah percaya angka dari query string. Tanpa batas atas, satu request `?batas=1000000` bisa
membuat server dan database kewalahan.

## 5. Tulis kontraknya

Kontrak yang hanya ada di kepala bukan kontrak. Paling sederhana, tulis tabel di README proyek:

| Method | URL | Body | Sukses | Error |
|---|---|---|---|---|
| GET | `/api/v1/buku?halaman&batas` | - | 200 `{data, meta}` | - |
| POST | `/api/v1/buku` | `{judul, harga}` | 201 `{data}` | 400 `VALIDASI_GAGAL`, 401 |

Di tim, kontrak sering ditulis dengan format **OpenAPI** (dulu disebut Swagger), yang bisa diubah
menjadi halaman dokumentasi interaktif. Untuk portofolio, tabel di README sudah sangat membantu
pewawancara.

## Kesalahan umum

- Mengembalikan 200 untuk semua hal, termasuk error, dengan `{ "sukses": false }` di dalamnya.
  Frontend jadi tidak bisa memakai `res.ok`, dan alat monitoring menganggap semuanya berhasil.
- Bentuk error berbeda-beda: kadang `{ message }`, kadang `{ error }`, kadang teks biasa.
- Kata kerja di URL (`/getBuku`, `/deleteBuku`).
- Mengirim seluruh tabel tanpa paginasi.
- Membocorkan pesan error database ke klien.

## Ringkasan

- Kontrak API adalah kesepakatan tentang URL, body, bentuk sukses, dan bentuk error.
- URL berisi kata benda jamak, method menentukan aksi, `/api/v1` memberi ruang untuk perubahan.
- 401 artinya "belum dikenal", 403 artinya "dikenal tapi tidak boleh".
- Satu bentuk response untuk semua endpoint, dengan `kode` yang tetap untuk error.
- Paginasi dengan batas atas. Angka dari query string selalu dibersihkan.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [01-latihan-fullstack](../../../materi-praktikum/01-latihan-fullstack/TUGAS.md) soal 01–02.
- Topik berikutnya: [Frontend memanggil API](../02-frontend-memanggil-api/teori.md).
