# Soal Teori: Express, Routing, dan Middleware

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Membaca data permintaan

Untuk rute `app.get("/api/toko/:tokoId/produk", ...)` dan permintaan
`GET /api/toko/4/produk?kategori=kopi&halaman=2`, tulis cara membaca:

a. id toko (sebagai angka)
b. kategori
c. halaman (sebagai angka)

## Soal 2: Tebak status

Pakai kode rute catatan di teori (data awal: satu catatan dengan id 1). Tebak status untuk
permintaan berikut, **berurutan**:

1. `GET /api/catatan/1`
2. `POST /api/catatan` dengan body `{"judul": "   "}`
3. `POST /api/catatan` dengan body `{"judul": "Belajar Router"}`
4. `DELETE /api/catatan/2`
5. `GET /api/catatan/2`
6. `GET /api/produk`

## Soal 3: Lupa `return`

```javascript
app.get("/api/produk/:id", (req, res) => {
  const produk = cari(Number(req.params.id));
  if (!produk) {
    res.status(404).json({ pesan: "Tidak ditemukan" });
  }
  res.json(produk);
});
```

Apa yang terjadi saat produk tidak ditemukan? Perbaiki.

## Soal 4: Middleware yang macet

```javascript
app.use((req, res, next) => {
  console.log(req.method, req.url);
});
```

Setelah middleware ini dipasang, semua permintaan tidak pernah dijawab. Kenapa?

## Soal 5: Urutan

```javascript
app.post("/api/catatan", (req, res) => {
  res.json({ judul: req.body?.judul });
});
app.use(express.json());
```

Klien mengirim `{"judul": "Halo"}` dengan header `Content-Type: application/json`. Apa isi
jawabannya? Kenapa? Perbaiki.

## Soal 6: Error handler

a. Kenapa error handler Express harus punya empat parameter?
b. Kenapa handler 404 dan error handler ditaruh paling bawah?
c. Kenapa error handler sebaiknya tidak mengirim `err.stack` ke klien?

## Soal 7: Async di Express 4

```javascript
app.get("/api/laporan", async (req, res) => {
  const data = await db.query("SELECT ...");
  res.json(data.rows);
});
```

Database mati. Apa yang dialami klien, dan apa yang terjadi di server? Perbaiki.

## Soal 8: Lapisan

Untuk fitur "tambah catatan", tentukan di lapisan mana (route, controller, service) setiap
pekerjaan berikut sebaiknya ditaruh:

a. Menghubungkan `POST /api/catatan` ke fungsi `buat`
b. Mengecek judul tidak kosong dan tidak lebih dari 100 karakter
c. Membaca `req.body.judul`
d. Memilih status 201 dan mengirim JSON
e. Menentukan id baru dan menyimpan catatan

## Soal 9: Middleware untuk rute tertentu

Tulis middleware `wajibJson` yang membalas 415 dengan pesan
`"Content-Type harus application/json"` kalau header `content-type` permintaan bukan
`application/json`, lalu pasang hanya di rute `POST /api/catatan`.
