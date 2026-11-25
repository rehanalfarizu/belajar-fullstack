# HTTP dan REST: Bahasa Percakapan Browser dan Server

> Waktu baca: 25 menit. Buka tab **Network** di Chrome DevTools, lalu buka situs apa pun. Setiap
> baris di sana adalah satu percakapan HTTP.
>
> Prasyarat: [Node.js, modul, dan npm](../../01-nodejs-fundamental/01-node-modul-dan-npm/teori.md).

## Kenapa ini penting

Setiap kali React mengambil data, setiap kali form login dikirim, setiap kali aplikasi HP
memuat daftar produk, yang terjadi adalah **permintaan HTTP** ke server dan **jawaban HTTP**
kembali. API yang kamu buat di Fase 3 adalah server yang menjawab permintaan seperti ini.

Di interview, pertanyaan seperti "apa beda PUT dan PATCH?", "status code apa untuk data tidak
ditemukan?", atau "apa yang terjadi dari mengetik URL sampai halaman muncul?" sangat sering
muncul. Semua jawabannya ada di topik ini.

## Analogi: memesan di restoran

- Kamu (**klien**: browser, React, Postman) memberi pesanan ke pelayan.
- Pesanan berisi **apa** yang diinginkan (method), **menu apa** (URL), dan **catatan tambahan**
  (body, misalnya "tanpa gula").
- Dapur (**server**) memproses, lalu pelayan membawa **jawaban**: makanannya (body) dan
  keterangan (status: "ini pesananmu", "maaf, habis", "dapur sedang bermasalah").

Setiap pesanan berdiri sendiri. Pelayan tidak mengingat pesananmu sebelumnya kecuali kamu
menunjukkan nomor meja. Ini sifat **stateless** HTTP, dan alasan kenapa login memerlukan token
(dibahas di topik autentikasi).

## Anatomi permintaan (request)

```text
POST /api/catatan?draf=true HTTP/1.1         ← method, path, query
Host: localhost:3000                          ← header
Content-Type: application/json                ← header: jenis isi body
Authorization: Bearer eyJhbGciOi...           ← header: identitas

{"judul": "Belajar Express"}                  ← body
```

| Bagian | Contoh | Dibaca di Express sebagai |
|---|---|---|
| Method | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` | `req.method` |
| Path parameter | `/api/catatan/7` → id 7 | `req.params.id` |
| Query string | `?selesai=false&halaman=2` | `req.query.selesai` |
| Header | `Authorization`, `Content-Type` | `req.headers.authorization` |
| Body | JSON yang dikirim | `req.body` |

Ingat: semua yang datang dari URL dan header adalah **teks**. `req.params.id` bernilai `"7"`,
bukan `7`.

## Anatomi jawaban (response)

```text
HTTP/1.1 201 Created                         ← status
Content-Type: application/json               ← header

{"id": 2, "judul": "Belajar Express", "selesai": false}   ← body
```

## Method: apa yang ingin dilakukan

| Method | Arti | CRUD | Contoh |
|---|---|---|---|
| `GET` | Ambil data, tidak mengubah apa pun | Read | `GET /api/catatan` |
| `POST` | Buat data baru | Create | `POST /api/catatan` |
| `PUT` | Ganti **seluruh** data | Update | `PUT /api/catatan/7` |
| `PATCH` | Ubah **sebagian** data | Update | `PATCH /api/catatan/7` dengan `{"selesai": true}` |
| `DELETE` | Hapus data | Delete | `DELETE /api/catatan/7` |

`GET` tidak boleh mengubah data. Browser, mesin pencari, dan alat lain boleh mengulang `GET`
kapan saja. Kalau `GET /hapus-semua` benar-benar menghapus, satu bot pencari bisa menghabisi
databasemu.

## Status code: hasilnya bagaimana

Digit pertama menunjukkan kelompoknya:

| Kelompok | Arti | Siapa yang perlu memperbaiki |
|---|---|---|
| **2xx** | Berhasil | Tidak ada |
| **4xx** | Kesalahan dari **klien** (permintaannya salah) | Pengirim permintaan |
| **5xx** | Kesalahan di **server** | Developer backend |

Yang paling sering dipakai:

| Kode | Nama | Kapan |
|---|---|---|
| 200 | OK | `GET` berhasil, `PUT`/`PATCH` berhasil |
| 201 | Created | `POST` berhasil membuat data |
| 204 | No Content | `DELETE` berhasil, tidak ada isi yang dikirim |
| 400 | Bad Request | Input tidak valid: judul kosong, JSON rusak |
| 401 | Unauthorized | Belum login, atau token tidak valid |
| 403 | Forbidden | Sudah login, tapi **tidak berhak** (bukan pemilik, bukan admin) |
| 404 | Not Found | Data atau rute tidak ada |
| 409 | Conflict | Bentrok dengan data yang ada: email sudah terdaftar |
| 500 | Internal Server Error | Bug atau kegagalan di server |

Kesalahan klasik: membalas semua kegagalan dengan `200` dan `{"sukses": false}`, atau semua
error dengan `500`. Frontend jadi tidak bisa membedakan "input salah" dari "server rusak".

### 401 atau 403?

- **401**: "Saya tidak tahu kamu siapa." Solusinya login.
- **403**: "Saya tahu kamu siapa, tapi kamu tidak boleh." Login ulang tidak membantu.

## REST: cara rapi merancang URL

REST adalah gaya merancang API dengan **resource** (kata benda) di URL dan **method** sebagai
kata kerjanya.

| ❌ Kurang tepat | ✅ Gaya REST |
|---|---|
| `GET /ambilSemuaCatatan` | `GET /api/catatan` |
| `POST /buatCatatan` | `POST /api/catatan` |
| `POST /hapusCatatan?id=7` | `DELETE /api/catatan/7` |
| `GET /api/catatan/hapus/7` | `DELETE /api/catatan/7` |
| `GET /api/user/3/ambilPesanan` | `GET /api/users/3/pesanan` |

Aturan praktis:

- Kata benda, biasanya jamak: `/api/produk`, `/api/users`.
- Id di path untuk satu data: `/api/produk/7`.
- Filter, urutan, dan halaman di query: `/api/produk?kategori=kopi&urut=harga&halaman=2`.
- Hubungan antar-resource bertingkat secukupnya: `/api/users/3/pesanan`.

## JSON: format isi yang disepakati

Body request dan response API hampir selalu **JSON**: teks dengan bentuk seperti object
JavaScript, tapi kunci **wajib** memakai tanda kutip ganda.

```json
{ "id": 7, "judul": "Belajar REST", "tag": ["backend"], "selesai": false }
```

Header `Content-Type: application/json` memberi tahu penerima bahwa isinya JSON. Kalau klien
lupa mengirim header ini, Express tidak membaca body-nya.

## Mencoba API

- **Browser**: hanya bisa `GET` lewat address bar.
- **curl** di terminal:

```bash
curl -i http://localhost:3000/api/catatan
curl -i -X POST http://localhost:3000/api/catatan \
  -H "Content-Type: application/json" \
  -d '{"judul":"Belajar curl"}'
```

  Opsi `-i` menampilkan status dan header, bukan hanya body.
- **Postman** atau **Thunder Client** di VS Code: lebih nyaman untuk menyimpan kumpulan
  permintaan.

## Kesalahan umum

- **Kata kerja di URL** dan semua aksi memakai `POST`.
- **`GET` yang mengubah data.**
- **Selalu `200`** walau gagal, atau selalu `500`.
- **Tertukar 401 dan 403.**
- **Lupa header `Content-Type`** saat mengirim JSON.
- **Menganggap `req.params.id` sebagai angka.**

## Ringkasan

- HTTP = permintaan (method, URL, header, body) dan jawaban (status, header, body).
- Method: GET ambil, POST buat, PUT ganti semua, PATCH ubah sebagian, DELETE hapus.
- Status: 2xx berhasil, 4xx salah klien, 5xx salah server. Hafalkan 200, 201, 204, 400, 401,
  403, 404, 409, 500.
- REST: kata benda di URL, method sebagai kata kerja, filter di query.
- Isi dalam JSON dengan `Content-Type: application/json`.

## Lanjut

- Bacaan pendamping: bagian dokumentasi API di
  [membaca dokumen teknis](../../../../level-0-dasar-engineering/materi-teori/05-membaca-dokumen-teknis.md).
- Topik berikutnya: [Express: routing dan middleware](../02-express-routing-dan-middleware/teori.md).
