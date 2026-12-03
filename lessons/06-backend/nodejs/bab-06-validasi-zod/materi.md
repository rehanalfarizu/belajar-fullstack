# Bab 6. Validasi dengan Zod

> Prasyarat: [Bab 5](../bab-05-middleware-dan-error/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

**Aturan pertama backend: jangan pernah percaya data dari luar.** Body, query, parameter, dan header bisa
diisi apa saja oleh siapa saja: angka negatif, string 5 MB, field `isAdmin: true`. Frontend boleh
memvalidasi demi kenyamanan pengguna, tapi backend **wajib** memvalidasi lagi, karena siapa pun bisa
mengirim request tanpa lewat frontend (cukup dengan `curl`).

Menulis `if` untuk setiap field cepat menjadi panjang (lihat kunci bab 4 Level 3). **Zod** membuat aturan
itu menjadi satu *skema* yang bisa dibaca.

## 6.1 Skema dan `safeParse`

Kode: `contoh/01-skema.mjs`

```js
import { z } from "zod";

const skemaBuku = z.object({
  judul: z.string().trim().min(1, "judul wajib diisi"),
  penulis: z.string().trim().min(1, "penulis wajib diisi"),
  kategori: z.enum(["fiksi", "nonfiksi", "teknologi"]),
  tahun: z.number().int().min(1900).max(2100).optional(),
  stok: z.number().int().min(0).default(0),
});

const baik = skemaBuku.safeParse({ judul: "  Sapiens ", penulis: "Harari", kategori: "nonfiksi", id: 99 });
console.log(baik.success, baik.data);

const buruk = skemaBuku.safeParse({ judul: "", kategori: "komik", stok: -1 });
console.log(buruk.success);
for (const masalah of buruk.error.issues) {
  console.log(`- ${masalah.path.join(".")}: ${masalah.message}`);
}
```

### Hasilnya

```
true { judul: 'Sapiens', penulis: 'Harari', kategori: 'nonfiksi', stok: 0 }
false
- judul: judul wajib diisi
- penulis: Invalid input: expected string, received undefined
- kategori: Invalid option: expected one of "fiksi"|"nonfiksi"|"teknologi"
- stok: Too small: expected number to be >=0
```

Perhatikan tiga hal pada hasil pertama:

1. `"  Sapiens "` menjadi `"Sapiens"` karena `.trim()`.
2. `stok` yang tidak dikirim menjadi `0` karena `.default(0)`.
3. `id: 99` **hilang**. `z.object` membuang field yang tidak ada di skema. Inilah yang menutup lubang
   `Object.assign(satu, req.body)` di bab 4.

| Kode | Arti |
|---|---|
| `z.string()`, `z.number()`, `z.boolean()` | Tipe dasar |
| `.min(1, "pesan")`, `.max(n)` | Panjang string atau besar angka |
| `.int()` | Bilangan bulat |
| `z.enum([...])` | Salah satu dari daftar |
| `.optional()` | Boleh tidak ada |
| `.default(nilai)` | Kalau tidak ada, isi dengan nilai ini |
| `skema.safeParse(data)` | Tidak melempar error. Hasilnya `{ success: true, data }` atau `{ success: false, error }`. |
| `error.issues` | Daftar masalah, masing-masing punya `path` (field mana) dan `message` |

`skema.parse(data)` juga ada, tapi melempar error kalau gagal. Di backend, `safeParse` lebih mudah diubah
menjadi respons 400.

## 6.2 Middleware validasi

Kode: `contoh/app.mjs`

```js
import express from "express";
import { z } from "zod";

export const app = express();
app.use(express.json());

function validasi(skema) {
  return (req, res, next) => {
    const hasil = skema.safeParse(req.body);
    if (!hasil.success) {
      return res.status(400).json({
        error: "Data tidak valid",
        detail: hasil.error.issues.map((m) => ({ field: m.path.join("."), pesan: m.message })),
      });
    }
    req.body = hasil.data;     // pakai data yang sudah bersih
    next();
  };
}

const skemaBuku = z.object({
  judul: z.string().trim().min(1, "judul wajib diisi"),
  stok: z.number().int().min(0).default(0),
});

const buku = [];

app.post("/buku", validasi(skemaBuku), (req, res) => {
  const baru = { id: buku.length + 1, ...req.body };
  buku.push(baru);
  res.status(201).json(baru);
});
```

### Hasilnya

```
$ curl -X POST localhost:3000/buku -H 'content-type: application/json' -d '{"judul":" Clean Code ","isAdmin":true}'
{"id":1,"judul":"Clean Code","stok":0}

$ curl -X POST localhost:3000/buku -H 'content-type: application/json' -d '{"judul":"","stok":"5"}'
{"error":"Data tidak valid","detail":[{"field":"judul","pesan":"judul wajib diisi"},{"field":"stok","pesan":"Invalid input: expected number, received string"}]}
```

`stok: "5"` (string) ditolak karena skemanya `z.number()`. Body JSON bisa membawa angka asli, jadi
pengirim yang benar akan mengirim `5`.

## 6.3 Query dan parameter: `z.coerce`

Query dan parameter **selalu string**. Untuk itu ada `z.coerce`, yang mengubah tipe dulu baru memeriksa:

```js
const skemaQuery = z.object({
  halaman: z.coerce.number().int().min(1).default(1),
  kategori: z.enum(["fiksi", "nonfiksi", "teknologi"]).optional(),
});

skemaQuery.parse({ halaman: "2" });   // { halaman: 2 }
skemaQuery.parse({});                 // { halaman: 1 }
```

**Jebakan Express 5:** `req.query` hanya bisa dibaca, tidak bisa diganti (`req.query = ...` diabaikan).
Simpan hasil validasi query di tempat lain, misalnya `res.locals.query`. Ini dilatih di Level 3.

## Kesalahan umum

- Validasi hanya di frontend.
- Memakai `req.body` asli setelah validasi, bukan `hasil.data` yang sudah dibersihkan.
- `z.number()` untuk query, padahal query selalu string. Pakai `z.coerce.number()`.
- Mengirim seluruh objek `error` Zod ke pengguna. Ubah dulu ke bentuk sederhana `{ field, pesan }`.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.mjs`). Jalankan dari folder `lessons/06-backend/nodejs`:

```bash
npm run uji -- bab-06-validasi-zod/latihan/
```

Kerjakan sampai semua uji lulus. Jangan ubah file `.test.mjs`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Coba-coba skema

File: [`latihan/00-pemanasan.mjs`](latihan/00-pemanasan.mjs)

Ketik ulang `contoh/01-skema.mjs`. Ubah data `buruk` satu per satu sampai `success` menjadi `true`, dan catat setiap pesan yang hilang.

**Selesai kalau:**
- [ ] Tahu pesan mana berasal dari aturan mana.

### Level 1: Skema anggota

File: [`latihan/01-skema-anggota.mjs`](latihan/01-skema-anggota.mjs), [`latihan/01-skema-anggota.test.mjs`](latihan/01-skema-anggota.test.mjs)

Export `skemaAnggota`: `nama` string, di-trim, minimal 3 karakter (pesan `"nama minimal 3 huruf"`); `nim` berformat `22.11.0001` (dua angka, titik, dua angka, titik, empat angka; pesan `"format NIM salah"`); `prodi` salah satu dari `Informatika`, `Sistem Informasi`, `Teknik Komputer`; `email` opsional, harus email valid (`z.email()`).

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Middleware validasi dan NIM unik

File: [`latihan/02-daftar.mjs`](latihan/02-daftar.mjs), [`latihan/02-daftar.test.mjs`](latihan/02-daftar.test.mjs)

Export `validasi(skema)` (middleware seperti di materi, respons 400 `{ error: "Data tidak valid", detail: [{ field, pesan }] }`) dan `app` dengan `POST /anggota` yang memakai `skemaAnggota` dari Level 1. NIM yang sudah terdaftar → 409 `{ "error": "NIM sudah terdaftar" }`. Berhasil → 201 dengan `{ id, ...data }`. Tambahkan juga `PATCH /anggota/:id` dengan skema `skemaAnggota.partial()` (semua field opsional), tapi body kosong `{}` → 400 dengan field `""` dan pesan `"tidak ada yang diubah"` (pakai `.refine`).

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Validasi query dan parameter

File: [`latihan/03-query.mjs`](latihan/03-query.mjs), [`latihan/03-query.test.mjs`](latihan/03-query.test.mjs), [`latihan/buku.json`](latihan/buku.json)

Tulis ulang katalog bab 4 Level 3 memakai Zod. Export `validasiQuery(skema)` yang menyimpan hasil di `res.locals.query` (ingat: `req.query` tidak bisa diganti di Express 5) dan `app` dengan `GET /buku`. Skema query: `halaman` (coerce, int, ≥1, bawaan 1), `per` (coerce, int, 1–20, bawaan 5), `kategori` (enum, opsional), `tahunMin` dan `tahunMax` (coerce, int, opsional) dengan aturan `tahunMin ≤ tahunMax` kalau keduanya ada (pesan `"tahunMin tidak boleh lebih besar dari tahunMax"`, field `tahunMin`). Respons `{ data, total }`, diurutkan berdasarkan judul. Query salah → 400 seperti Level 2. Tambahkan juga `GET /buku/:id` dengan `z.coerce.number().int().positive()` untuk `id`: `/buku/abc` → 400, `/buku/99` → 404.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- Semua data dari luar divalidasi di backend.
- Zod: skema → `safeParse` → `data` yang bersih atau `error.issues`.
- Field asing dibuang otomatis, `z.coerce` untuk query dan parameter.

Berikutnya: [Bab 7. SQL dasar dengan PostgreSQL](../bab-07-sql-dasar/materi.md)
