# Kunci Bab 11. Otorisasi: Peran dan Kepemilikan

[Kembali ke materi](materi.md)

## Pemanasan

1. `anggotaId` diambil dari body, jadi Sari bisa meminjam atas nama Dodi, sampai batas pinjam Dodi habis.
   Perbaikan: ambil dari `req.pengguna.anggotaId`, dan hanya petugas yang boleh menyebut anggota lain.
2. `/peminjaman/:id/kembali` bisa dipanggil untuk peminjaman siapa saja, sehingga orang bisa "mengembalikan"
   buku yang sebenarnya masih dibawa orang lain. Perbaikan: hanya petugas (yang menerima bukunya secara
   fisik) yang boleh.
3. Tanpa `wajibLogin`, semua rute terbuka untuk siapa saja di internet.

## Level 1

```js
export function izinkan(...peranBoleh) {
  return (req, res, next) => {
    if (!req.pengguna) return res.status(401).json({ error: "Belum login" });
    if (!peranBoleh.includes(req.pengguna.peran)) {
      return res.status(403).json({ error: "Tidak punya akses" });
    }
    next();
  };
}
```

`...peranBoleh` (*rest parameter*) mengumpulkan semua argumen menjadi array, sehingga
`izinkan("petugas", "anggota")` bisa dipakai.

## Level 2

Lihat [`kunci-kode/02-peminjaman.mjs`](kunci-kode/02-peminjaman.mjs). Inti penutup IDOR:

```js
WHERE p.id = $1 AND p.anggota_id = $2    -- untuk anggota
WHERE p.id = $1 AND TRUE                 -- untuk petugas
```

Pemeriksaan kepemilikan berada di **query yang sama** dengan pengambilan data. Hasilnya sama-sama "tidak
ada baris" untuk "tidak ada" dan "bukan milikmu", jadi keduanya otomatis menjadi 404.

`syaratPemilik` menyusun potongan SQL, tapi isinya tetap konstanta (`TRUE` atau `p.anggota_id = $2`).
Nilai dari pengguna tetap lewat parameter.

## Level 3

Lihat [`kunci-kode/03-ulasan.mjs`](kunci-kode/03-ulasan.mjs).

- Ulasan bersifat terbuka (siapa pun bisa membacanya), jadi menjawab 403 untuk ulasan orang lain tidak
  membocorkan apa pun. Bandingkan dengan peminjaman di Level 2.
- `anggota_id` dan `buku_id` di body PATCH diabaikan, karena skema hanya mengenal `nilai` dan `komentar`.
- Pada POST, buku yang tidak ada diketahui dari error foreign key `23503`, tanpa `SELECT` terpisah.
- Petugas boleh menghapus (moderasi), tapi tidak boleh mengubah isi ulasan orang lain. Aturan bisnis
  seperti ini selalu ditanyakan ke pemilik aplikasi, bukan ditebak.
