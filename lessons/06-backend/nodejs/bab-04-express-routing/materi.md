# Bab 4. Express: Routing dan Parameter

> Prasyarat: [Bab 3](../bab-03-http-tanpa-framework/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Express adalah *framework* kecil di atas `node:http`. Ia mengurus pemilihan rute, membaca body, dan
mengirim JSON, sehingga kodemu fokus pada aturan bisnis. Kelas ini memakai Express 5.

## 4.1 Dua file: `app` dan `server`

Mulai bab ini setiap API dipecah jadi dua file:

| File | Isi | Kenapa |
|---|---|---|
| `app.mjs` | Membuat `app` dan semua rute, lalu `export` | Bisa diuji tanpa menyalakan server sungguhan |
| `server.mjs` | `import { app }` lalu `app.listen(port)` | Satu-satunya file yang benar-benar menyala |

Kode: `contoh/server.mjs`

```js
import { app } from "./app.mjs";

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => console.log(`API berjalan di http://localhost:${port}`));
```

Jalankan dari folder contoh: `node server.mjs`. Setiap kali mengubah kode, server harus dimatikan dan
dinyalakan ulang. Supaya otomatis, pakai `node --watch server.mjs`.

## 4.2 Lima rute CRUD

**CRUD** = *Create, Read, Update, Delete*, empat operasi dasar data. Dalam REST API, setiap operasi
punya method dan alamatnya sendiri:

| Operasi | Method dan path | Status berhasil |
|---|---|---|
| Daftar semua | `GET /buku` | 200 |
| Ambil satu | `GET /buku/:id` | 200 (404 kalau tidak ada) |
| Buat | `POST /buku` | **201** Created |
| Ubah sebagian | `PATCH /buku/:id` | 200 |
| Hapus | `DELETE /buku/:id` | **204** No Content, tanpa body |

Kode: `contoh/app.mjs`

```js
import express from "express";

export const app = express();
app.use(express.json());   // ubah body JSON menjadi req.body (dibahas di bab 5)

let buku = [
  { id: 1, judul: "Laskar Pelangi", stok: 3 },
  { id: 2, judul: "Sapiens", stok: 0 },
];
let idBerikut = 3;

app.get("/buku", (req, res) => {
  res.json(buku);
});

app.get("/buku/:id", (req, res) => {
  const satu = buku.find((b) => b.id === Number(req.params.id));
  if (!satu) return res.status(404).json({ error: "Buku tidak ditemukan" });
  res.json(satu);
});

app.post("/buku", (req, res) => {
  const { judul, stok = 0 } = req.body ?? {};
  if (!judul) return res.status(400).json({ error: "judul wajib diisi" });
  const baru = { id: idBerikut++, judul, stok };
  buku.push(baru);
  res.status(201).json(baru);
});

app.patch("/buku/:id", (req, res) => {
  const satu = buku.find((b) => b.id === Number(req.params.id));
  if (!satu) return res.status(404).json({ error: "Buku tidak ditemukan" });
  Object.assign(satu, req.body);
  res.json(satu);
});

app.delete("/buku/:id", (req, res) => {
  const sebelum = buku.length;
  buku = buku.filter((b) => b.id !== Number(req.params.id));
  if (buku.length === sebelum) return res.status(404).json({ error: "Buku tidak ditemukan" });
  res.status(204).end();
});
```

### Hasilnya

```
$ curl localhost:3000/buku/1
{"id":1,"judul":"Laskar Pelangi","stok":3}

$ curl -X POST localhost:3000/buku -H 'content-type: application/json' -d '{"judul":"Bumi Manusia","stok":2}'
{"id":3,"judul":"Bumi Manusia","stok":2}

$ curl -X PATCH localhost:3000/buku/2 -H 'content-type: application/json' -d '{"stok":5}'
{"id":2,"judul":"Sapiens","stok":5}

$ curl -s -o /dev/null -w '%{http_code}\n' -X DELETE localhost:3000/buku/1
204

$ curl localhost:3000/buku
[{"id":2,"judul":"Sapiens","stok":5},{"id":3,"judul":"Bumi Manusia","stok":2}]

$ curl -X POST localhost:3000/buku -H 'content-type: application/json' -d '{}'
{"error":"judul wajib diisi"}
```

| Kode | Arti |
|---|---|
| `app.get(path, handler)` | Daftarkan handler untuk method GET di path itu. Ada juga `post`, `put`, `patch`, `delete`. |
| `:id` di path | **Parameter rute**. Nilainya ada di `req.params.id`, **selalu string**. |
| `req.body` | Body yang sudah diubah dari JSON (karena `express.json()`) |
| `res.json(data)` | Kirim JSON dengan header yang benar |
| `res.status(201).json(...)` | Atur status dulu, lalu kirim |
| `res.status(204).end()` | Kirim tanpa body |

## 4.3 Parameter rute vs query

| Jenis | Contoh alamat | Dibaca dengan | Dipakai untuk |
|---|---|---|---|
| Parameter rute | `/buku/7` | `req.params.id` | Menunjuk **satu** data tertentu |
| Query | `/buku?kategori=fiksi&halaman=2` | `req.query.kategori` | Menyaring, mengurutkan, halaman |

Keduanya selalu string. `req.params.id === 7` tidak pernah benar, makanya contoh memakai `Number(...)`.

## 4.4 PUT vs PATCH

- `PUT` mengganti **seluruh** data: field yang tidak dikirim dianggap hilang.
- `PATCH` mengubah **sebagian**: hanya field yang dikirim yang berubah.

`Object.assign(satu, req.body)` di contoh sengaja polos dan **berbahaya**: pengirim bisa mengubah `id`,
atau menambah field apa saja. Bab 6 memperbaikinya dengan validasi.

## Kesalahan umum

- Membandingkan `req.params.id` (string) dengan angka.
- Lupa `return` sebelum `res.status(404)...`, lalu kode lanjut dan mengirim response kedua.
- Memakai GET untuk menghapus atau mengubah data. GET harus aman diulang dan tidak mengubah apa pun.
- Mengembalikan 200 dengan `{ error: ... }`.
- Lupa `express.json()`, sehingga `req.body` adalah `undefined`.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.mjs`). Jalankan dari folder `lessons/06-backend/nodejs`:

```bash
npm run uji -- bab-04-express-routing/latihan/
```

Kerjakan sampai semua uji lulus. Jangan ubah file `.test.mjs`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.mjs`](latihan/00-pemanasan.mjs)

Ketik ulang `contoh/app.mjs` dan `contoh/server.mjs`. Jalankan dengan `node --watch`, lalu coba keenam `curl` di materi.

**Selesai kalau:**
- [ ] Semua status sama dengan materi.

### Level 1: Daftar dan detail anggota

File: [`latihan/01-anggota.mjs`](latihan/01-anggota.mjs), [`latihan/01-anggota.test.mjs`](latihan/01-anggota.test.mjs)

Export `app` Express dengan dua rute: `GET /anggota` mengembalikan semua anggota, `GET /anggota/:nim` mengembalikan satu anggota berdasarkan NIM, atau 404 `{ "error": "Anggota tidak ditemukan" }`.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: CRUD catatan lengkap

File: [`latihan/02-catatan.mjs`](latihan/02-catatan.mjs), [`latihan/02-catatan.test.mjs`](latihan/02-catatan.test.mjs)

Export `app` dengan CRUD `/catatan`. Catatan berbentuk `{ id, judul, isi }`, id mulai 1 dan tidak pernah dipakai ulang walau ada yang dihapus. Aturan: `POST` → 201; `GET /catatan/:id`, `PUT`, `DELETE` → 404 `{ "error": "Catatan tidak ditemukan" }` kalau tidak ada; `PUT` mengganti `judul` dan `isi` (isi yang tidak dikirim menjadi `""`); `DELETE` → 204. `POST`/`PUT` tanpa `judul` (atau judul hanya spasi) → 400 `{ "error": "judul wajib diisi" }`. Field lain di body (misalnya `id`) diabaikan.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Halaman, urutan, dan pencarian

File: [`latihan/03-katalog.mjs`](latihan/03-katalog.mjs), [`latihan/03-katalog.test.mjs`](latihan/03-katalog.test.mjs), [`latihan/buku.json`](latihan/buku.json)

`GET /buku` menerima query opsional: `cari` (judul atau penulis mengandung teks, tanpa beda huruf besar), `urut` (`judul`, `tahun`, atau `-tahun` untuk terbaru dulu; bawaan `judul`), `halaman` (bawaan 1) dan `per` (bawaan 5, maksimal 20). Respons: `{ data, halaman, per, total, totalHalaman }`, dengan `total` dihitung **setelah** pencarian. `halaman`/`per` yang bukan bilangan bulat ≥ 1, atau `urut` yang tidak dikenal → 400 `{ "error": "Query tidak valid" }`. Data 12 buku sudah disediakan di file `buku.json`.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- Pisahkan `app.mjs` (rute, di-export) dan `server.mjs` (listen).
- CRUD: GET/POST/PATCH/PUT/DELETE dengan status 200/201/204/404/400.
- `req.params` untuk menunjuk, `req.query` untuk menyaring. Keduanya string.

Berikutnya: [Bab 5. Middleware dan penanganan error](../bab-05-middleware-dan-error/materi.md)
