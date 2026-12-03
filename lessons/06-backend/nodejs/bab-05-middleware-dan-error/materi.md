# Bab 5. Middleware dan Penanganan Error

> Prasyarat: [Bab 4](../bab-04-express-routing/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

## 5.1 Apa itu middleware

Setiap request di Express melewati **antrean fungsi** dari atas ke bawah sesuai urutan `app.use` dan
`app.get`. Setiap fungsi di antrean itu disebut *middleware*, dan bisa melakukan salah satu:

1. Mengirim response (antrean berhenti), atau
2. Memanggil `next()` (lanjut ke fungsi berikutnya), atau
3. Memanggil `next(err)` atau melempar error (lompat ke penangan error).

```
request → [pencatat] → [express.json] → [rute yang cocok] → response
                                       ↘ tidak ada yang cocok → [404]
              error di mana pun ───────────────────────────→ [penangan error]
```

`express.json()` di bab 4 adalah middleware: ia membaca body, mengubahnya jadi `req.body`, lalu `next()`.

## 5.2 Contoh lengkap

Kode: `contoh/app.mjs`

```js
import express from "express";

export const app = express();

// 1. Middleware pencatat: berjalan untuk SETIAP request
app.use((req, res, next) => {
  const mulai = Date.now();
  res.on("finish", () => {
    console.log(`${req.method} ${req.url} -> ${res.statusCode} (${Date.now() - mulai} ms)`);
  });
  next();                       // lanjut ke middleware/rute berikutnya
});

app.use(express.json());

const buku = [{ id: 1, judul: "Laskar Pelangi", stok: 3 }];

app.get("/buku", (req, res) => res.json(buku));

app.get("/rusak", () => {
  throw new Error("kode error di sini");
});

app.get("/rusak-async", async () => {
  await Promise.resolve();
  throw new Error("error di fungsi async");
});

// 2. Tidak ada rute yang cocok -> 404 JSON
app.use((req, res) => {
  res.status(404).json({ error: "Alamat tidak dikenal" });
});

// 3. Penangan error: EMPAT parameter
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Body harus JSON" });
  }
  console.error("ERROR:", err.message);
  res.status(500).json({ error: "Terjadi kesalahan di server" });
});
```

### Hasilnya

```
$ curl localhost:3000/buku
[{"id":1,"judul":"Laskar Pelangi","stok":3}]

$ curl localhost:3000/tidak-ada
{"error":"Alamat tidak dikenal"}

$ curl localhost:3000/rusak
{"error":"Terjadi kesalahan di server"}

$ curl localhost:3000/rusak-async
{"error":"Terjadi kesalahan di server"}

$ curl -X POST localhost:3000/buku -H 'content-type: application/json' -d '{rusak'
{"error":"Body harus JSON"}
```

Sementara itu, di terminal server tercetak:

```
API berjalan di http://localhost:3000
GET /buku -> 200 (4 ms)
ERROR: kode error di sini
GET /rusak -> 500 (1 ms)
GET /tidak-ada -> 404 (0 ms)
```

(Angka milidetik akan berbeda di laptopmu.)

| Bagian | Arti |
|---|---|
| `(req, res, next)` | Middleware biasa. `next()` meneruskan. |
| `res.on("finish", ...)` | Jalankan sesuatu setelah response selesai dikirim, saat status sudah diketahui |
| `app.use(fn)` tanpa path | Berlaku untuk semua alamat |
| `app.use` 404 di **akhir** | Hanya tercapai kalau tidak ada rute di atasnya yang mengirim response |
| `(err, req, res, next)` | Penangan error. Express mengenalinya dari **jumlah parameter**: harus empat, walau `next` tidak dipakai. |
| `err.type === "entity.parse.failed"` | Error dari `express.json()` saat body bukan JSON. Ini salah pengirim, jadi 400. |

Express 5 menangkap error dari fungsi `async` secara otomatis (`/rusak-async`). Di Express 4 harus
`try`/`catch` lalu `next(err)` sendiri, dan banyak tutorial lama masih menulis seperti itu.

## 5.3 Jangan bocorkan detail error

Pesan 500 sengaja umum. Mengirim `err.message` atau *stack trace* ke pengguna membocorkan nama file, versi
paket, bahkan isi query database. Detail cukup dicatat di log server (`console.error`).

Untuk error yang **memang** ingin diberitahukan (404, 409, 400), buat jenis error sendiri:

```js
export class ErrorHttp extends Error {
  constructor(status, pesan) {
    super(pesan);
    this.status = status;
  }
}

// di rute:
throw new ErrorHttp(404, "Buku tidak ditemukan");

// di penangan error:
if (err instanceof ErrorHttp) {
  return res.status(err.status).json({ error: err.message });
}
```

Pola ini dipakai mulai bab 9 dan dilatih di Level 1.

## 5.4 Middleware untuk sebagian rute

```js
app.get("/admin/laporan", wajibAdmin, (req, res) => { ... });   // satu rute

const admin = express.Router();                                  // sekelompok rute
admin.use(wajibAdmin);
admin.get("/laporan", ...);
app.use("/admin", admin);
```

`express.Router()` adalah "app kecil" dengan rute dan middleware sendiri, dipasang di bawah awalan path.

## Kesalahan umum

- Lupa `next()`: request menggantung.
- Memanggil `next()` **dan** mengirim response: `ERR_HTTP_HEADERS_SENT`.
- Penangan error dengan tiga parameter: Express menganggapnya middleware biasa.
- Penangan 404 diletakkan di atas rute, sehingga semua alamat menjadi 404.
- Mengirim `err.stack` ke pengguna.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.mjs`). Jalankan dari folder `lessons/06-backend/nodejs`:

```bash
npm run uji -- bab-05-middleware-dan-error/latihan/
```

Kerjakan sampai semua uji lulus. Jangan ubah file `.test.mjs`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Urutan middleware

File: [`latihan/00-pemanasan.mjs`](latihan/00-pemanasan.mjs)

Ketik ulang `contoh/app.mjs`. Lalu pindahkan penangan 404 ke atas `app.get("/buku")` dan lihat akibatnya. Kembalikan, lalu hapus parameter `next` dari penangan error dan lihat akibatnya. Tulis keduanya di `jawaban.md`.

**Selesai kalau:**
- [ ] Bisa menjelaskan kenapa urutan dan jumlah parameter penting.

### Level 1: ErrorHttp dan penangan error

File: [`latihan/01-error.mjs`](latihan/01-error.mjs), [`latihan/01-error.test.mjs`](latihan/01-error.test.mjs)

Lengkapi class `ErrorHttp`, penangan 404, dan penangan error. Rute sudah ada. Aturan penangan error: `ErrorHttp` → status dan pesannya sendiri; body bukan JSON → 400 `{ "error": "Body harus JSON" }`; error lain → 500 `{ "error": "Terjadi kesalahan di server" }` tanpa membocorkan pesan aslinya. Alamat tidak dikenal → 404 `{ "error": "Alamat tidak dikenal" }`.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Kunci API untuk rute admin

File: [`latihan/02-kunci-api.mjs`](latihan/02-kunci-api.mjs), [`latihan/02-kunci-api.test.mjs`](latihan/02-kunci-api.test.mjs)

Buat middleware `wajibKunciApi` yang memeriksa header `x-api-key`. Kalau tidak ada atau tidak sama dengan `process.env.KUNCI_API` (bawaan `"kunci-latihan"`), jawab 401 `{ "error": "Kunci API salah" }`. Pasang **hanya** di router `/admin` memakai `express.Router()`. `GET /katalog` tetap terbuka. Router admin punya `GET /admin/statistik` → `{ "buku": 12, "anggota": 6 }`.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Pembatas laju (rate limiter)

File: [`latihan/03-batasi.mjs`](latihan/03-batasi.mjs), [`latihan/03-batasi.test.mjs`](latihan/03-batasi.test.mjs)

Export fungsi `batasi({ maks, jendelaMs })` yang mengembalikan middleware. Setiap alamat IP (`req.ip`) boleh melakukan paling banyak `maks` request dalam satu jendela waktu. Request berikutnya dijawab 429 `{ "error": "Terlalu banyak permintaan" }` dengan header `Retry-After` berisi sisa detik (dibulatkan ke atas). Setelah jendela berakhir, hitungan mulai dari nol. Setiap respons yang lolos diberi header `X-RateLimit-Remaining`. Export juga `app` yang memasang `batasi({ maks: 3, jendelaMs: 1000 })` di `POST /login` saja (`/login` menjawab `{ ok: true }`). Kenapa justru rute login yang paling perlu dibatasi?

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- Middleware = fungsi di antrean. Kirim response, atau `next()`, atau lempar error.
- Urutan penting: middleware umum → rute → 404 → penangan error (4 parameter).
- 4xx dengan pesan jelas lewat `ErrorHttp`, 500 dengan pesan umum.

Berikutnya: [Bab 6. Validasi dengan Zod](../bab-06-validasi-zod/materi.md)
