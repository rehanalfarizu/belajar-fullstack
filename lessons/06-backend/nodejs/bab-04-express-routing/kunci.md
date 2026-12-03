# Kunci Bab 4. Express: Routing dan Parameter

[Kembali ke materi](materi.md)

## Level 1

```js
app.get("/anggota", (req, res) => {
  res.json(anggota);
});

app.get("/anggota/:nim", (req, res) => {
  const satu = anggota.find((a) => a.nim === req.params.nim);
  if (!satu) return res.status(404).json({ error: "Anggota tidak ditemukan" });
  res.json(satu);
});
```

NIM dibandingkan sebagai string, jadi tidak perlu `Number()`. NIM memang bukan angka: `22.11.0001` punya
titik, dan nol di depan penting.

## Level 2

Lihat [`kunci-kode/02-catatan.mjs`](kunci-kode/02-catatan.mjs). Pola yang dipakai:

```js
function cari(req, res) {
  const satu = catatan.find((c) => c.id === Number(req.params.id));
  if (!satu) res.status(404).json({ error: "Catatan tidak ditemukan" });
  return satu;
}
```

Fungsi bantu ini dipakai tiga rute. Ia mengirim 404 sendiri dan mengembalikan `undefined`, sehingga rute
cukup `if (!satu) return;`.

- `idBerikut++` (bukan `catatan.length + 1`): setelah ada yang dihapus, `length + 1` bisa menghasilkan id
  yang sama dengan data yang masih ada.
- Objek baru dibangun dari field yang dipilih (`{ id, judul, isi }`), bukan menyalin `req.body`. Itulah
  sebabnya `id: 99` dari pengirim diabaikan.

## Level 3

Lihat [`kunci-kode/03-katalog.mjs`](kunci-kode/03-katalog.mjs). Bagian pentingnya:

```js
const PEMBANDING = {
  judul: (a, b) => a.judul.localeCompare(b.judul),
  tahun: (a, b) => a.tahun - b.tahun,
  "-tahun": (a, b) => b.tahun - a.tahun,
};
```

Objek pembanding sekaligus menjadi daftar nilai `urut` yang sah (`urut in PEMBANDING`). `toSorted` tidak
mengubah array asli. Kalau memakai `sort`, urutan `buku` ikut berubah untuk request berikutnya.

Urutan langkah: **saring → urutkan → potong halaman**. `total` dan `totalHalaman` dihitung dari hasil
saring, sebelum dipotong. Ini pola yang sama dengan `WHERE`, `ORDER BY`, `LIMIT`/`OFFSET` di SQL (bab 7).
