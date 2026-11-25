# Kunci Jawaban: Berpikir seperti Penyerang

Zod 4, escape `LIKE`, daftar putih `ORDER BY`, perilaku `SameSite`, Helmet, dan express-rate-limit
sudah dicoba langsung (PostgreSQL 16, Chromium, Express 4).

---

## Soal 1

**a. Broken Access Control (A01).** Siapa pun yang login bisa mengubah alamat milik orang lain
dengan mengganti `:id`. Tambahkan pemeriksaan pemilik:

```js
const hasil = await pool.query(
  "UPDATE alamat SET jalan = $1 WHERE id = $2 AND user_id = $3",
  [req.body.jalan, req.params.id, req.user.sub],
);
if (hasil.rowCount === 0) return res.status(404).json({ error: { kode: "ALAMAT_TIDAK_DITEMUKAN", pesan: "Alamat tidak ditemukan" } });
```

(Menjawab 404, bukan 403, juga tidak memberi tahu bahwa alamat dengan id itu ada.) Validasi
`jalan` juga.

**b. Software or Data Integrity Failures (A08)**, atau secara umum "mempercayai data dari klien".
Harga dikirim klien, sehingga pembeli bisa mengirim `harga: 1`. Ambil harga dari database
berdasarkan `bukuId`, lalu hitung total di server. Validasi `jumlah` (bilangan bulat positif dengan
batas atas).

**c. Security Misconfiguration (A02).** Pesan error dan stack trace bocor ke klien, memberi tahu
penyerang struktur kode, library, dan kadang query. Catat detailnya di log server, kirim pesan
umum ke klien:

```js
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: { kode: "KESALAHAN_SERVER", pesan: "Terjadi kesalahan, coba lagi nanti" } });
});
```

## Soal 2

```js
const ulasanSchema = z.object({
  bukuId: z.number().int().positive(),
  bintang: z.number().int().min(1).max(5),
  komentar: z.string().trim().max(500).optional(),
});
```

`hasil.data` berisi `{ bukuId: 3, bintang: 5 }`. `userId` dibuang karena tidak ada di skema. Itu
penting karena pemilik ulasan harus diambil dari token (`req.user.sub`), bukan dari body. Kalau
`userId` dari body ikut dipakai, pengguna bisa menulis ulasan atas nama orang lain.

## Soal 3

a. **Tidak.** Nilai dikirim sebagai parameter, jadi `'` atau `OR 1=1` dianggap teks biasa.
b. Semua penulis dikembalikan. Di `LIKE`, `_` berarti "satu karakter apa saja", sehingga `%_%`
   cocok dengan semua nama yang tidak kosong.
c. Escape karakter khusus `LIKE`:

```js
const escapeLike = (s) => s.replace(/[\\%_]/g, (c) => "\\" + c);
pool.query("SELECT nama FROM penulis WHERE nama ILIKE $1", [`%${escapeLike(q)}%`]);
```

## Soal 4

Parameter `$1` hanya bisa menggantikan **nilai**, bukan nama kolom. `ORDER BY $1` mengurutkan
berdasarkan nilai teks yang sama untuk semua baris, sehingga urutannya tidak berubah. Pakai
daftar putih:

```js
const KOLOM = { judul: "judul", harga: "harga", terbaru: "dibuat_pada" };
const kolom = KOLOM[req.query.urut] ?? "id";
const arah = req.query.arah === "desc" ? "DESC" : "ASC";
pool.query(`SELECT * FROM buku ORDER BY ${kolom} ${arah}`);
```

## Soal 5

a. `SameSite=Lax` tetap mengirim cookie saat pengguna membuka **tautan** (`GET`) dari situs lain.
   Penyerang cukup membuat tautan atau mengarahkan halaman ke URL transfer itu, dan transfer
   terjadi dengan cookie korban.
b. `GET` tidak boleh mengubah data. Ubah menjadi `POST /api/transfer` dengan body JSON. Untuk
   transaksi uang, tambahkan konfirmasi (misalnya PIN atau kode OTP).
c. **Tidak**, selama cookie `SameSite=Lax` (atau `Strict`). Dalam percobaan, form `POST` dari situs
   lain tiba tanpa cookie (`cookieAda: false`). Kalau cookie diubah menjadi `SameSite=None`,
   perlindungan ini hilang, dan dibutuhkan pemeriksaan header `Origin` atau CSRF token.

## Soal 6

Status **429 Too Many Requests**, dengan header **`Retry-After`** (dalam percobaan bernilai 900
detik, yaitu 15 menit). Kelemahan penyimpanan di memori: hitungan hilang saat server di-restart,
dan kalau ada beberapa instance server, masing-masing menghitung sendiri sehingga batasnya bisa
dilewati. Solusinya penyimpanan bersama seperti Redis.

## Soal 7

CORS diterapkan oleh **browser** untuk melindungi pengguna, bukan oleh server untuk melindungi
dirinya. Curl, Postman, script Python, atau bot tidak menerapkan CORS dan tetap bisa memanggil API
dengan bebas. Bahkan di browser, request sederhana tetap sampai dan dijalankan di server; browser
hanya menahan jawabannya. Keamanan backend tetap butuh autentikasi, otorisasi, validasi, dan
pembatasan request.
