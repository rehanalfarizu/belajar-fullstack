# Bab 3. HTTP Tanpa Framework

> Prasyarat: [Bab 2](../bab-02-file-path-dan-env/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Sebelum memakai Express, lihat dulu apa yang sebenarnya terjadi saat browser meminta halaman. Dengan
begitu Express nanti tidak terasa seperti sihir.

## 3.1 Request dan response

Setiap interaksi web adalah satu **request** dan satu **response**:

```
Request (dari browser/aplikasi)              Response (dari server)
───────────────────────────────              ───────────────────────────────
GET /buku/1 HTTP/1.1                         HTTP/1.1 200 OK
Host: localhost:3000                         content-type: application/json
Accept: application/json
                                             {"id":1,"judul":"Laskar Pelangi"}
```

| Bagian request | Contoh | Arti |
|---|---|---|
| Method | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` | Apa yang ingin dilakukan: ambil, buat, ganti, ubah sebagian, hapus |
| Path | `/buku/1` | Apa yang dituju |
| Header | `Accept: application/json` | Keterangan tambahan |
| Body | `{"judul":"..."}` | Data yang dikirim (untuk POST/PUT/PATCH) |

| Kode status | Arti |
|---|---|
| `200` OK, `201` Created, `204` No Content | Berhasil |
| `400` Bad Request | Data dari pengirim salah |
| `401` Unauthorized, `403` Forbidden | Belum login, atau login tapi tidak berhak |
| `404` Not Found | Tidak ada |
| `500` Internal Server Error | Server yang salah |

Angka depan memberi tahu siapa yang salah: **4xx = pengirim, 5xx = server**.

## 3.2 Server pertama

Kode: `contoh/01-server.mjs`

```js
import http from "node:http";

const server = http.createServer((req, res) => {
  console.log(req.method, req.url);
  res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
  res.end("Halo dari server perpustakaan");
});

const port = Number(process.env.PORT ?? 3000);
server.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
```

Jalankan `node 01-server.mjs`. Server **tidak berhenti**: ia menunggu request. Buka
`http://localhost:3000` di browser, atau dari terminal lain pakai `curl`. Hentikan server dengan `Ctrl+C`.

### Hasilnya

```
$ curl -i localhost:3000/apa-saja
HTTP/1.1 200 OK
content-type: text/plain; charset=utf-8
Date: Thu, 26 Nov 2026 08:12:41 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Transfer-Encoding: chunked

Halo dari server perpustakaan
```

`curl -i` menampilkan baris status dan header. Server ini menjawab hal yang sama untuk alamat apa pun,
karena belum ada pemilihan rute.

| Kode | Arti |
|---|---|
| `http.createServer((req, res) => ...)` | Fungsi ini dijalankan untuk **setiap** request |
| `req.method`, `req.url` | Method dan alamat yang diminta |
| `res.writeHead(status, header)` | Tulis status dan header |
| `res.end(isi)` | Kirim isi dan tutup response. Tanpa ini, browser menunggu selamanya. |
| `server.listen(port)` | Mulai mendengarkan di port itu |

## 3.3 Rute dan JSON

Kode: `contoh/02-rute.mjs`

```js
import http from "node:http";

const buku = [
  { id: 1, judul: "Laskar Pelangi" },
  { id: 2, judul: "Sapiens" },
];

function kirimJson(res, status, data) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");

  if (req.method === "GET" && url.pathname === "/buku") {
    return kirimJson(res, 200, buku);
  }

  const cocok = url.pathname.match(/^\/buku\/(\d+)$/);
  if (req.method === "GET" && cocok) {
    const satu = buku.find((b) => b.id === Number(cocok[1]));
    return satu ? kirimJson(res, 200, satu) : kirimJson(res, 404, { error: "Buku tidak ditemukan" });
  }

  kirimJson(res, 404, { error: "Alamat tidak dikenal" });
});

server.listen(Number(process.env.PORT ?? 3000));
```

### Hasilnya

```
$ curl localhost:3000/buku
[{"id":1,"judul":"Laskar Pelangi"},{"id":2,"judul":"Sapiens"}]

$ curl localhost:3000/buku/2
{"id":2,"judul":"Sapiens"}

$ curl -i localhost:3000/buku/9
HTTP/1.1 404 Not Found
content-type: application/json
Date: Thu, 26 Nov 2026 08:12:41 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Transfer-Encoding: chunked

{"error":"Buku tidak ditemukan"}

$ curl localhost:3000/lain
{"error":"Alamat tidak dikenal"}
```

- `new URL(req.url, "http://localhost")` memecah alamat menjadi `pathname` dan parameter `?...`.
- Rute dipilih manual dengan `if`. Untuk `/buku/:id` dipakai *regular expression*.
- Setiap cabang harus mengirim response tepat satu kali. `return` mencegah kode jatuh ke cabang berikutnya.

Bayangkan aplikasi dengan 40 rute, body JSON, dan penanganan error: kode seperti ini cepat menjadi
berantakan. Itulah yang diselesaikan Express di bab 4.

## Kesalahan umum

- Lupa `res.end()`: request menggantung sampai *timeout*.
- Mengirim response dua kali: `Error [ERR_HTTP_HEADERS_SENT]`.
- Port sudah dipakai: `EADDRINUSE`. Matikan server lama (`Ctrl+C`) atau pakai port lain.
- Mengirim objek tanpa `JSON.stringify` dan tanpa header `content-type: application/json`.
- Status 200 untuk error, sehingga aplikasi pemanggil mengira berhasil.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.mjs`). Jalankan dari folder `lessons/06-backend/nodejs`:

```bash
npm run uji -- bab-03-http-tanpa-framework/latihan/
```

Kerjakan sampai semua uji lulus. Jangan ubah file `.test.mjs`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Ketik ulang dan curl

File: [`latihan/00-pemanasan.mjs`](latihan/00-pemanasan.mjs)

Ketik ulang `contoh/02-rute.mjs`. Jalankan, lalu dari terminal kedua coba keempat `curl` di materi. Coba juga buka `/buku` di browser dan lihat tab Network.

**Selesai kalau:**
- [ ] Keempat respons sesuai materi.

### Level 1: Rute status

File: [`latihan/01-status.mjs`](latihan/01-status.mjs), [`latihan/01-status.test.mjs`](latihan/01-status.test.mjs)

Export fungsi `buatServer()` yang mengembalikan server dari `http.createServer` (**tanpa** `listen`). `GET /status` menjawab 200 JSON `{ "status": "ok", "waktu": <ISO string> }`. Alamat lain 404 JSON `{ "error": "Alamat tidak dikenal" }`.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Filter lewat query

File: [`latihan/02-query.mjs`](latihan/02-query.mjs), [`latihan/02-query.test.mjs`](latihan/02-query.test.mjs)

`buatServer()` dengan data buku di file. `GET /buku` mengembalikan semua buku, `GET /buku?kategori=fiksi` hanya kategori itu, `GET /buku?tersedia=1` hanya yang stoknya > 0, dan keduanya bisa digabung. `GET /buku?kategori=komik` (kategori tidak dikenal) menjawab 400 `{ "error": "Kategori tidak dikenal" }`.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Membaca body POST

File: [`latihan/03-body.mjs`](latihan/03-body.mjs), [`latihan/03-body.test.mjs`](latihan/03-body.test.mjs)

`POST /catatan` menerima body JSON `{ "teks": "..." }`, menyimpannya di array, dan menjawab 201 dengan `{ id, teks }` (id mulai 1). `GET /catatan` mengembalikan semua. Body yang bukan JSON valid → 400 `{ "error": "Body harus JSON" }`. `teks` kosong atau bukan string → 400 `{ "error": "teks wajib diisi" }`. Body dibaca dengan `for await (const potongan of req)`. Cari tahu sendiri kenapa body datang dalam potongan.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- Request = method + path + header + body. Response = status + header + body.
- 2xx berhasil, 4xx salah pengirim, 5xx salah server.
- `http.createServer` → periksa method dan path → `writeHead` + `end`, tepat sekali.

Berikutnya: [Bab 4. Express](../bab-04-express-routing/materi.md)
