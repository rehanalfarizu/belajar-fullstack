# Soal Teori: Node dan PostgreSQL

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Pool

Jelaskan dengan analogi kenapa aplikasi memakai `Pool`, dan kenapa `new Pool(...)` tidak boleh
ditulis di dalam setiap handler.

## Soal 2: SQL injection

```javascript
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  const sql = `SELECT * FROM users WHERE email = '${email}' AND password_hash = '${password}'`;
  const { rows } = await pool.query(sql);
  if (rows.length > 0) return res.json({ pesan: "Berhasil masuk" });
  res.status(401).json({ pesan: "Email atau password salah" });
});
```

a. Penyerang mengisi email `admin@toko.id' --` dan password apa saja. Tulis SQL yang
   terbentuk. Apa yang terjadi? (Di PostgreSQL, `--` memulai komentar sampai akhir baris.)
b. Sebutkan masalah lain di kode ini selain SQL injection.
c. Tulis ulang bagian query dengan parameter.

## Soal 3: Hasil `pool.query`

```javascript
const hasil = await pool.query("SELECT id, nama FROM pelanggan WHERE kota = $1", ["Medan"]);
```

Tidak ada pelanggan dari Medan. Apa isi `hasil.rows` dan `hasil.rowCount`? Apa yang sebaiknya
dikembalikan fungsi repository?

## Soal 4: Angka atau teks?

```javascript
const { rows } = await pool.query("SELECT SUM(total) AS omzet FROM pesanan");
const target = rows[0].omzet + 10000;
```

`SUM(total)` bernilai 290000. Apa isi `target`? Kenapa? Perbaiki.

## Soal 5: Error ke status HTTP

Tentukan status HTTP untuk setiap `error.code`:

a. `23505` saat mendaftar
b. `22P02` saat `GET /api/pesanan/abc`
c. `23503` saat membuat pesanan untuk `pelanggan_id` 999
d. Database mati (`ECONNREFUSED`)

## Soal 6: Transaksi

Fitur checkout melakukan tiga langkah: membuat baris `pesanan`, membuat baris `detail_pesanan`
untuk setiap barang, dan mengurangi stok produk.

a. Apa yang bisa terjadi kalau langkah kedua gagal tanpa transaksi?
b. Tulis kerangka kode transaksinya (cukup `BEGIN`, langkah-langkah sebagai komentar, `COMMIT`,
   `ROLLBACK`, dan `release`).
c. Kenapa transaksi tidak boleh memakai `pool.query`?

## Soal 7: Lupa `release`

Setelah aplikasi berjalan beberapa menit, semua request tiba-tiba menggantung. Di kode ada
`const client = await pool.connect();` tanpa `client.release()`. Jelaskan hubungannya.

## Soal 8: Urutan dari query string

Endpoint `GET /api/produk?urut=harga` ingin mengurutkan berdasarkan kolom pilihan pengguna.
Kenapa `ORDER BY $1` tidak bekerja seperti yang diharapkan, dan bagaimana cara aman
mengizinkan urutan dinamis?
