# Express: Routing dan Middleware

> Waktu baca: 30 menit. Buat folder kosong, `npm init -y`, `npm install express`, lalu ketik
> contohnya. Uji dengan curl atau Postman.
>
> Prasyarat: [HTTP dan REST](../01-http-dan-rest/teori.md).

## Kenapa ini penting

Express adalah library Node yang paling banyak dipakai untuk membuat API. Isinya sederhana:
cara **mencocokkan permintaan dengan fungsi** (routing), dan cara **memasang langkah-langkah di
antaranya** (middleware). Begitu dua ide ini paham, framework lain (NestJS, Fastify, bahkan
Laravel) terasa familiar, karena memakai konsep yang sama.

Contoh di topik ini memakai Express 4 dan gaya `require`, sama dengan latihan di repo.

## Server paling kecil

```javascript
const express = require("express");
const app = express();

app.use(express.json()); // baca body JSON → req.body

app.get("/api/halo", (req, res) => {
  res.json({ pesan: "Halo dari Express" });
});

const PORT = Number(process.env.PORT ?? 3000);
app.listen(PORT, () => console.log(`Server jalan di http://localhost:${PORT}`));
```

`app.get(path, handler)` artinya: "kalau ada `GET` ke path ini, jalankan handler". Handler
menerima `req` (permintaan) dan `res` (alat untuk menjawab).

## Routing: satu resource lengkap

Contoh API catatan yang menyimpan data di array (di Fase 3 nanti diganti PostgreSQL).

```javascript
let catatan = [{ id: 1, judul: "Belajar Express", selesai: false }];

// READ semua, dengan filter opsional ?selesai=true
app.get("/api/catatan", (req, res) => {
  const { selesai } = req.query;
  const hasil =
    selesai === undefined
      ? catatan
      : catatan.filter((c) => String(c.selesai) === selesai);
  res.json(hasil);
});

// READ satu
app.get("/api/catatan/:id", (req, res) => {
  const id = Number(req.params.id);
  const ketemu = catatan.find((c) => c.id === id);
  if (!ketemu) {
    return res.status(404).json({ pesan: "Catatan tidak ditemukan" });
  }
  res.json(ketemu);
});

// CREATE
app.post("/api/catatan", (req, res) => {
  const { judul } = req.body ?? {};
  if (typeof judul !== "string" || judul.trim() === "") {
    return res.status(400).json({ pesan: "Judul wajib diisi" });
  }
  const id = catatan.length ? Math.max(...catatan.map((c) => c.id)) + 1 : 1;
  const baru = { id, judul: judul.trim(), selesai: false };
  catatan = [...catatan, baru];
  res.status(201).json(baru);
});

// DELETE
app.delete("/api/catatan/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!catatan.some((c) => c.id === id)) {
    return res.status(404).json({ pesan: "Catatan tidak ditemukan" });
  }
  catatan = catatan.filter((c) => c.id !== id);
  res.status(204).end();
});
```

Pola CRUD dari Fase 2 dipakai lagi, hanya dibungkus permintaan dan jawaban HTTP. Hasil uji nyata:

| Permintaan | Status | Body |
|---|---|---|
| `GET /api/catatan/1` | 200 | `{"id":1,"judul":"Belajar Express","selesai":false}` |
| `GET /api/catatan/99` | 404 | `{"pesan":"Catatan tidak ditemukan"}` |
| `POST /api/catatan` body `{"judul":"  Belajar SQL  "}` | 201 | `{"id":2,"judul":"Belajar SQL","selesai":false}` |
| `POST /api/catatan` body `{"judul":""}` | 400 | `{"pesan":"Judul wajib diisi"}` |
| `DELETE /api/catatan/1` | 204 | (kosong) |
| `DELETE /api/catatan/1` sekali lagi | 404 | `{"pesan":"Catatan tidak ditemukan"}` |

### Tiga kebiasaan penting di handler

1. **`return` sebelum `res.status(...).json(...)`** di setiap cabang gagal. Tanpa `return`,
   kode di bawahnya tetap jalan dan mencoba menjawab dua kali (error
   `Cannot set headers after they are sent to the client`).
2. **Ubah `req.params` ke angka** sebelum dibandingkan.
3. **Validasi `req.body` di server**, walaupun form di frontend sudah punya `required`.

## Middleware: langkah di antara permintaan dan jawaban

Middleware adalah fungsi `(req, res, next)` yang dijalankan **berurutan** sebelum handler.
Setiap middleware boleh:

- membaca atau menambah sesuatu ke `req` (misalnya data user yang login),
- menjawab langsung dan menghentikan alur (misalnya menolak yang belum login),
- atau memanggil `next()` untuk meneruskan ke langkah berikutnya.

```text
permintaan → express.json() → logger → cekLogin → handler rute → jawaban
```

Analogi: pemeriksaan di bandara. Cek tiket, cek bagasi, cek paspor, baru naik pesawat. Setiap
pos bisa meloloskan (`next()`) atau menolak (menjawab dengan error).

```javascript
function logger(req, res, next) {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next(); // WAJIB, kalau tidak permintaan berhenti di sini
}

app.use(logger); // untuk semua rute di bawahnya
```

Middleware hanya untuk rute tertentu:

```javascript
function hanyaAdmin(req, res, next) {
  if (req.user?.peran !== "admin") {
    return res.status(403).json({ pesan: "Khusus admin" });
  }
  next();
}

app.delete("/api/produk/:id", hanyaAdmin, hapusProduk);
```

**Urutan penting.** `app.use(express.json())` harus dipasang **sebelum** rute yang membaca
`req.body`. Express menjalankan semuanya dari atas ke bawah.

## Menangani rute yang tidak ada dan error

Taruh dua middleware ini **paling bawah**, setelah semua rute:

```javascript
// 404: tidak ada rute yang cocok
app.use((req, res) => {
  res.status(404).json({ pesan: `Rute ${req.method} ${req.path} tidak ada` });
});

// error handler: EMPAT parameter
app.use((err, req, res, next) => {
  console.error(err); // catat lengkap untuk developer
  const status = err.status ?? 500;
  res.status(status).json({
    pesan: status === 500 ? "Terjadi kesalahan di server" : err.message,
  });
});
```

- Express mengenali error handler dari **empat** parameternya.
- `err.status` dipakai karena beberapa error sudah membawa statusnya sendiri. Contohnya body
  JSON yang rusak: `express.json()` melempar error dengan `status` 400.
- Pesan untuk klien dibuat umum; detail teknis hanya di log server.

### Error di handler `async` (Express 4)

Error di handler biasa otomatis sampai ke error handler. Error di handler **async** tidak: di
Express 4, permintaan menggantung dan Node mencatat *unhandled rejection*. Teruskan sendiri
dengan `next(error)`:

```javascript
app.get("/api/laporan", async (req, res, next) => {
  try {
    const data = await ambilLaporan();
    res.json(data);
  } catch (error) {
    next(error);
  }
});
```

(Express 5 sudah meneruskan error async secara otomatis, tapi latihan di repo ini memakai
Express 4.)

## Merapikan: Router dan lapisan

Kalau semua rute ditulis di satu file, file itu cepat membengkak. Pisahkan:

```text
src/
├── index.js                   ← membuat app, memasang middleware dan router
├── routes/catatan.routes.js   ← peta URL → controller
├── controllers/catatan.controller.js ← baca req, panggil service, kirim res
└── services/catatan.service.js       ← aturan bisnis, tanpa req/res
```

```javascript
// routes/catatan.routes.js
const router = require("express").Router();
const controller = require("../controllers/catatan.controller");

router.get("/", controller.daftar);
router.get("/:id", controller.detail);
router.post("/", controller.buat);
router.delete("/:id", controller.hapus);

module.exports = router;

// index.js
app.use("/api/catatan", require("./routes/catatan.routes"));
```

Pembagian tugasnya:

| Lapisan | Tugas | Tidak boleh |
|---|---|---|
| Route | Memetakan method + URL ke fungsi | Berisi logika |
| Controller | Membaca `req`, memanggil service, memilih status, mengirim `res` | Berisi aturan bisnis panjang |
| Service | Aturan bisnis (validasi, perhitungan) | Menyentuh `req` atau `res` |

Service tanpa `req`/`res` bisa diuji dengan `node:test` biasa, persis seperti fungsi kasir di
Minggu 8. Strukturnya dijelaskan lebih lengkap di
[materi kode rapi bagian 4.2](../../../../level-0-dasar-engineering/materi-teori/06-kode-rapi-dan-struktur-folder.md).

## Kesalahan umum

- **Lupa `return`** sebelum menjawab di cabang gagal.
- **Lupa `next()`** di middleware.
- **`express.json()` dipasang setelah rute.**
- **Error handler dengan tiga parameter**, atau dipasang di atas rute.
- **Handler async tanpa `try/catch` + `next(error)`** di Express 4.
- **Mengirim `err.stack` atau pesan database ke klien.**
- **Semua kode di `index.js`.**

## Ringkasan

- `app.METHOD(path, handler)`; baca `req.params`, `req.query`, `req.body`; jawab dengan
  `res.status(...).json(...)`.
- Middleware `(req, res, next)` berjalan berurutan; panggil `next()` atau jawab.
- 404 handler dan error handler `(err, req, res, next)` paling bawah.
- Handler async: `try/catch` + `next(error)`.
- Pisahkan route, controller, service.

## Lanjut

- Praktikum: [routing dan middleware](../../../materi-praktikum/02-latihan-express/soal/01-routing-dan-middleware.md),
  [middleware kustom](../../../materi-praktikum/02-latihan-express/soal/02-middleware-kustom.md),
  [request body dan error handling](../../../materi-praktikum/02-latihan-express/soal/03-request-body-dan-error-handling.md),
  dan [RESTful API](../../../materi-praktikum/02-latihan-express/soal/04-restful-api.md).
- Tutorial: [server Express pertama](../../../tutorial/01-membuat-server-express-pertama.md).
- Topik berikutnya: [SQL dasar](../../03-database-sql-postgresql/01-sql-dasar/teori.md).
