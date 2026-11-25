# Kunci Jawaban: Express, Routing, dan Middleware

Status dan perilaku di sini sudah dicek dengan Express 4.22 dan Node.js 22.

---

## Soal 1

```javascript
const tokoId = Number(req.params.tokoId);   // a
const { kategori } = req.query;             // b: "kopi"
const halaman = Number(req.query.halaman);  // c: 2
```

Semua nilai dari URL berupa teks. Kalau `halaman` tidak dikirim, `Number(undefined)` adalah
`NaN`, jadi biasanya diberi nilai bawaan: `Number(req.query.halaman ?? 1)`.

## Soal 2

1. **200**
2. **400**: setelah `trim()`, judulnya kosong.
3. **201**: catatan baru dengan id 2.
4. **204**
5. **404**: id 2 sudah dihapus.
6. **404**: dari handler "rute tidak ada".

## Soal 3

`res.status(404).json(...)` mengirim jawaban, tapi fungsi **terus berjalan** ke
`res.json(produk)`. Express mencoba mengirim jawaban kedua dan mencatat error
`Cannot set headers after they are sent to the client`.

```javascript
if (!produk) {
  return res.status(404).json({ pesan: "Tidak ditemukan" });
}
res.json(produk);
```

## Soal 4

Middleware tidak memanggil `next()` dan tidak mengirim jawaban. Permintaan berhenti di
middleware ini selamanya; klien menunggu sampai *timeout*. Tambahkan `next();` di akhir.

## Soal 5

Jawabannya `{}`. Karena `judul` bernilai `undefined`, kuncinya dibuang oleh JSON. Rute
dijalankan **sebelum** `express.json()` dipasang, jadi body belum dibaca dan `req.body` kosong.

Perbaikan: pasang `app.use(express.json());` di atas semua rute.

## Soal 6

a. Express membedakan middleware biasa dan error handler dari **jumlah parameter**. Fungsi
   dengan empat parameter `(err, req, res, next)` dianggap error handler. Dengan tiga parameter,
   Express menganggapnya middleware biasa dan melewatinya saat ada error.
b. Middleware dijalankan berurutan. Handler 404 hanya boleh dicapai kalau **tidak ada** rute
   yang cocok, jadi harus setelah semua rute. Error handler juga harus setelah rute supaya bisa
   menerima error dari rute mana pun.
c. Stack trace membocorkan informasi internal (nama file, struktur folder, library yang
   dipakai, kadang isi query) yang bisa dimanfaatkan penyerang, dan tidak berguna bagi pengguna.
   Catat di log server saja.

## Soal 7

- **Klien**: permintaan menggantung tanpa jawaban sampai timeout.
- **Server**: error tidak sampai ke error handler. Node mencatat *unhandled rejection*, dan
  tergantung pengaturan, proses server bisa berhenti, sehingga **semua** pengguna terdampak.

```javascript
app.get("/api/laporan", async (req, res, next) => {
  try {
    const data = await db.query("SELECT ...");
    res.json(data.rows);
  } catch (error) {
    next(error);
  }
});
```

## Soal 8

a. **Route**
b. **Service** (aturan bisnis)
c. **Controller**
d. **Controller**
e. **Service** (di Fase 3, penyimpanannya diteruskan ke *repository* yang menulis query)

## Soal 9

```javascript
function wajibJson(req, res, next) {
  if (!req.is("application/json")) {
    return res.status(415).json({ pesan: "Content-Type harus application/json" });
  }
  next();
}

app.post("/api/catatan", wajibJson, controller.buat);
```

`req.is(...)` adalah bantuan Express untuk mengecek `Content-Type`. Membandingkan
`req.headers["content-type"]` secara langsung juga diterima, tapi ingat header itu bisa berisi
tambahan seperti `application/json; charset=utf-8`.
