# Kunci Bab 9. Node.js + PostgreSQL

[Kembali ke materi](materi.md)

## Pemanasan

Pada versi "ditempel", query menjadi
`SELECT ... WHERE nim = 'x'; DELETE FROM ulasan; --'`. Query biasa (tanpa parameter) boleh berisi
beberapa perintah, jadi `DELETE` ikut dijalankan, dan `--` mengubah sisa kutip menjadi komentar. Dengan
`$1`, seluruh teks itu hanya dianggap sebagai NIM yang aneh, dan hasilnya 0 baris.

## Level 1

Lihat [`kunci-kode/01-katalog.mjs`](kunci-kode/01-katalog.mjs).

```js
const { rows } = await pool.query(`SELECT ${KOLOM} FROM buku WHERE kategori = $1 ORDER BY judul`, [kategori]);
```

Template string `${KOLOM}` di sini **aman**, karena `KOLOM` adalah konstanta di kode, bukan dari pengguna.
Aturannya: nilai dari luar → `$1`. Nama kolom atau tabel tidak bisa diberikan lewat `$1`, jadi kalau
pengguna boleh memilih kolom (misalnya `?urut=tahun`), cocokkan dulu dengan daftar yang diizinkan, seperti
`PEMBANDING` di bab 4.

Express 5 menangkap error dari fungsi `async`, jadi rute tidak perlu `try`/`catch` untuk error yang tidak
ditangani khusus.

## Level 2

Lihat [`kunci-kode/02-anggota.mjs`](kunci-kode/02-anggota.mjs). Polanya:

```js
try {
  const { rows: [baru] } = await pool.query("INSERT ... RETURNING ...", [nama, nim, prodi]);
  res.status(201).json(baru);
} catch (error) {
  if (error.code === "23505") return res.status(409).json({ error: "NIM sudah terdaftar" });
  throw error;   // error lain diteruskan ke penangan error → 500
}
```

Kenapa tidak `SELECT` dulu untuk memeriksa NIM? Di antara `SELECT` dan `INSERT`, permintaan lain bisa
mendaftarkan NIM yang sama. Aturan `UNIQUE` di database adalah satu-satunya pemeriksaan yang tidak bisa
diselip. Ini disebut pola "coba dulu, tangani errornya".

`/anggota/99999999999` memicu error `22P02`/`22003` (angka terlalu besar untuk `INTEGER`). Error ini tidak
ditangani khusus, jadi menjadi 500 tanpa pesan asli. Di aplikasi nyata, `id` divalidasi dengan Zod dulu
(bab 6 Level 3) supaya menjadi 400.

## Level 3

Lihat [`kunci-kode/03-pinjam.mjs`](kunci-kode/03-pinjam.mjs). Tiga gagasan utama:

1. **Fungsi `transaksi(kerja)`** membungkus `BEGIN`/`COMMIT`/`ROLLBACK`/`release`, sehingga rute hanya
   berisi aturan bisnis. Melempar `ErrorHttp` di dalamnya otomatis membatalkan semua perubahan.
2. **`UPDATE ... WHERE stok > 0`** membuat uji 5 permintaan bersamaan lulus. Database mengunci baris buku
   saat `UPDATE` pertama, permintaan lain menunggu, lalu melihat stok yang sudah berkurang.
3. **`SELECT ... FOR UPDATE`** pada anggota: tanpa ini, dua permintaan dari anggota yang sama bisa
   sama-sama menghitung `aktif = 2` lalu keduanya berhasil, sehingga anggota itu punya 4 pinjaman.
   `FOR UPDATE` mengunci baris sampai transaksi selesai, sehingga permintaan kedua menunggu.

`GREATEST(CURRENT_DATE - jatuh_tempo, 0)` membuat keterlambatan tidak pernah negatif.

Nama kolom database `snake_case` (`anggota_id`) diubah menjadi `camelCase` (`anggotaId`) di respons, karena
itu kebiasaan JSON di JavaScript. Bab 13 memindahkan pengubahan ini ke satu tempat (*repository*).
