# Kunci Bab 12. Proyek: Perpustakaan React

[Kembali ke materi](materi.md)

Kode lengkap: [`kunci-kode/perpustakaan-react/src/`](kunci-kode/perpustakaan-react/src/). Semua uji di `latihan/perpustakaan-react/uji/` lulus dengan kode
ini. Jalankan dengan `npm run proyek:kunci`.

## Keputusan desain dan alasannya

**`api.js` adalah satu-satunya pintu ke server.** Setiap halaman memanggil `api.xxx()`. Kalau alamat API
berubah, cara login berubah, atau ingin menambah header, hanya satu file yang diubah. Uji pun cukup
mengganti satu modul.

**`minta()` melempar `Error` dengan `status`.** Halaman bisa membedakan "tidak ditemukan" (404, tampilkan
pesan biasa) dari "server bermasalah" (tampilkan error dan Coba lagi). Lihat `Detail.jsx`:

```jsx
api.detailBuku(id).catch((e) => {
  if (e.status === 404 || e.status === 400) return null;
  throw e;
})
```

**Filter di alamat.** Katalog tidak punya state untuk `cari`, `kategori`, atau `halaman`. Semua dibaca dari
`useSearchParams`, sehingga alamat bisa dibagikan dan tombol Back bekerja (bab 7.3). Satu-satunya state
adalah teks yang sedang diketik (`ketikan`), karena pencarian baru dijalankan saat tombol Cari ditekan.

**`PenyediaAuth` + `WajibMasuk`.** Context menyimpan pengguna yang login dan apakah pemeriksaan sesi sudah
selesai (`siap`). Tanpa `siap`, membuka `/pinjaman` langsung akan mengarahkan ke `/masuk` sebelum `api.saya()`
sempat menjawab, padahal pengguna sebenarnya masih login. `WajibMasuk` menyimpan alamat asal di `state`
navigasi, supaya setelah masuk pengguna kembali ke halaman yang tadi dibukanya.

**`Keadaan` sebagai komponen bersama.** Memuat dan error tampil sama di semua halaman, ditulis sekali.

**Pemeriksaan peran di frontend hanya untuk tampilan.** Menyembunyikan tombol Kembalikan dari anggota tidak
mengamankan apa pun. Yang mengamankan adalah `izinkan("petugas")` di API Kelas Node. Coba kirim
`POST /api/peminjaman/2/kembali` sebagai Sari dari tab Console: API menjawab 403.

## Yang sengaja belum ada

Dikerjakan di Kelas Fullstack: daftar pinjam (keranjang) sebelum meminjam beberapa buku sekaligus, notifikasi
jatuh tempo, mengunggah sampul, dan menjadikan semuanya online.
