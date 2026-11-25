# Soal Teori: Keamanan dan Performa Backend

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Temukan masalahnya

Sebutkan minimal lima masalah keamanan atau performa di kode ini:

```javascript
const pool = new Pool({ connectionString: "postgres://postgres:admin123@db.toko.id/toko" });

app.get("/api/users", async (req, res) => {
  const { rows } = await pool.query(`SELECT * FROM users WHERE kota = '${req.query.kota}'`);
  res.json(rows);
});

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message, stack: err.stack });
});
```

## Soal 2: Rate limiting

Kenapa endpoint login perlu dibatasi jumlah percobaannya? Status HTTP apa yang dikirim saat
batas terlampaui?

## Soal 3: Paginasi

Tulis query SQL untuk halaman ke-4 dari daftar produk, 25 produk per halaman, urut berdasarkan
id. Kenapa server sebaiknya membatasi `per_halaman` maksimal?

## Soal 4: Index

a. Jelaskan dengan analogi apa itu index.
b. Kolom mana di tabel `pesanan (id, pelanggan_id, status, total, dibuat_pada)` yang paling
   masuk akal diberi index kalau halaman "riwayat pesanan saya" sering dibuka?
c. Kenapa tidak memberi index ke semua kolom saja?

## Soal 5: N+1

```javascript
const produk = await pool.query("SELECT * FROM produk LIMIT 50");
for (const p of produk.rows) {
  const k = await pool.query("SELECT nama FROM kategori WHERE id = $1", [p.kategori_id]);
  p.kategori = k.rows[0].nama;
}
```

a. Berapa query yang dijalankan?
b. Tulis ulang dengan satu query.

## Soal 6: CORS

Kenapa mengizinkan semua asal (`*`) untuk API yang memakai login kurang aman? Apa
pengaturan yang lebih tepat untuk proyek portofolio dengan frontend di
`https://catatan-rina.vercel.app`?

## Soal 7: Ukur dulu

Temanmu langsung menambahkan cache di semua endpoint karena "API-nya lambat". Apa yang
seharusnya dilakukan lebih dulu?
