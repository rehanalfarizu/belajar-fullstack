# Soal Teori: Berpikir seperti Penyerang

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Cari celahnya

Untuk setiap kode, sebutkan celahnya, kategori OWASP-nya, dan cara memperbaikinya.

```js
// a
app.put("/api/alamat/:id", wajibLogin, async (req, res) => {
  await pool.query("UPDATE alamat SET jalan = $1 WHERE id = $2", [req.body.jalan, req.params.id]);
  res.json({ ok: true });
});

// b
app.post("/api/pesanan", wajibLogin, async (req, res) => {
  const { bukuId, jumlah, harga } = req.body;
  await pool.query("INSERT INTO pesanan (user_id, buku_id, jumlah, total) VALUES ($1, $2, $3, $4)",
    [req.user.sub, bukuId, jumlah, harga * jumlah]);
  res.status(201).end();
});

// c
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message, stack: err.stack });
});
```

## Soal 2: Skema Zod

Tulis skema Zod untuk ulasan buku dengan aturan:

- `bukuId`: bilangan bulat positif.
- `bintang`: bilangan bulat 1 sampai 5.
- `komentar`: teks, spasi di tepi dibuang, maksimal 500 huruf, opsional.

Lalu jawab: kalau body berisi `{ bukuId: 3, bintang: 5, userId: 99 }`, apa isi `hasil.data`?
Kenapa itu penting?

## Soal 3: Pencarian

```js
pool.query("SELECT nama FROM penulis WHERE nama ILIKE $1", [`%${q}%`]);
```

a. Apakah kode ini rentan SQL injection?
b. Apa hasilnya kalau `q` berisi `_`? Kenapa?
c. Perbaiki.

## Soal 4: Urutan

```js
pool.query(`SELECT * FROM buku ORDER BY ${req.query.urut}`);
```

Kenapa tidak bisa diperbaiki dengan `ORDER BY $1`? Tulis versi yang aman.

## Soal 5: CSRF

Aplikasi bank sederhana memakai cookie login `SameSite=Lax`. Endpoint transfernya:
`GET /api/transfer?ke=123&jumlah=500000`.

a. Kenapa `SameSite=Lax` tidak melindungi endpoint ini?
b. Perbaiki desainnya.
c. Kalau endpoint diubah menjadi `POST`, apakah form tersembunyi di situs lain masih bisa
   mengirimnya dengan cookie login? Jelaskan.

## Soal 6: Rate limit

Login dibatasi 5 kali per 15 menit. Apa status code ke-6, dan header apa yang memberi tahu klien
kapan boleh mencoba lagi? Sebutkan satu kelemahan menyimpan hitungan di memori proses.

## Soal 7: CORS bukan pengaman

"Backend saya aman karena CORS hanya mengizinkan `https://tokobuku.vercel.app`." Jelaskan kenapa
pernyataan ini keliru.
