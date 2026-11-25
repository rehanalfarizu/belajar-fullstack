# Kunci Jawaban: HTTP dan REST

---

## Soal 1

- Method: `GET`
- Path parameter: `12` (untuk rute `/api/produk/:id`)
- Query string: `mata_uang=idr`
- Header: `Authorization: Bearer abc123`

Di Express: `req.params.id`, nilainya **teks** `"12"`. Ubah dengan `Number(req.params.id)`
sebelum dibandingkan dengan id angka.

## Soal 2

a. `GET /api/pesanan`
b. `POST /api/users` (atau `POST /api/auth/register`)
c. `PATCH /api/pesanan/:id` dengan body `{ "status": "dikirim" }`
d. `DELETE /api/alamat/:id`
e. `PUT /api/profil`

## Soal 3

a. **201** Created
b. **404** Not Found
c. **400** Bad Request (sebagian API memakai 422 Unprocessable Entity untuk validasi; keduanya
   diterima asal konsisten)
d. **401** Unauthorized
e. **403** Forbidden
f. **409** Conflict
g. **500** Internal Server Error (atau 503 Service Unavailable)
h. **204** No Content

## Soal 4

a. `GET /api/users`
b. `DELETE /api/produk/5`
c. `POST /api/orders`
d. `PATCH /api/users/8` dengan body `{ "email": "..." }`
e. `GET /api/produk?cari=kopi`

## Soal 5

`GET` dianggap aman dan boleh diulang kapan saja. Browser bisa memuat tautan lebih awal untuk
mempercepat halaman, bot pencari dan pratinjau tautan di aplikasi chat bisa membukanya, dan
riwayat browser bisa memuatnya ulang. Pesanan bisa batal tanpa ada yang menekan tombol.

Desain yang benar: tombol (bukan tautan) yang mengirim `PATCH /api/pesanan/7` dengan body
`{ "status": "dibatalkan" }`, dan hanya pemilik pesanan (dengan token) yang boleh.

## Soal 6

- Frontend tidak bisa mengandalkan `response.ok` atau status untuk tahu berhasil atau gagal;
  setiap respons harus dibaca isinya dulu.
- Tidak bisa membedakan jenis kegagalan (input salah, belum login, tidak ada, server rusak)
  tanpa membandingkan teks pesan, yang mudah berubah.
- Alat pemantau, log server, dan cache tidak mengenali kegagalan, karena semuanya tercatat
  "berhasil".

## Soal 7

Contoh:

> Gedung kantor memakai kartu akses. **401**: kamu datang tanpa kartu, atau kartumu palsu atau
> kedaluwarsa. Satpam tidak tahu kamu siapa, jadi kamu diminta mengurus kartu (login).
> **403**: kartumu sah dan satpam tahu kamu siapa, tapi kamu mencoba masuk ruang server yang
> hanya boleh dimasuki tim IT. Mengurus kartu ulang tidak membantu; kamu memang tidak berhak.

## Soal 8

Valid: **a**, **d**, **e**.

- b: kunci tanpa tanda kutip.
- c: tanda kutip tunggal tidak diizinkan di JSON.

## Soal 9

Setiap permintaan berdiri sendiri; server tidak otomatis mengingat siapa yang mengirim
permintaan sebelumnya. Akibatnya, setelah login, klien harus **menyertakan bukti identitas di
setiap permintaan**, misalnya token di header `Authorization` atau cookie sesi. Server memeriksa
bukti itu setiap kali.
