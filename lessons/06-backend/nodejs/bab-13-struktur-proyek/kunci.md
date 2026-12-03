# Kunci Bab 13. Struktur Proyek

[Kembali ke materi](materi.md)

## Pemanasan

Yang sulit ditentukan biasanya **transaksi**: `BEGIN`/`COMMIT` itu SQL (repository), tapi keputusan "dua
perubahan ini harus berhasil bersama" adalah aturan bisnis (service). Pola yang umum: service yang memulai
transaksi lewat fungsi bantu, lalu memberikan koneksi transaksi itu ke repository. Bab 14 memakai pola ini.

## Level 1

Lihat [`kunci-kode/01-repo-anggota.mjs`](kunci-kode/01-repo-anggota.mjs). `count(*)` di PostgreSQL bertipe
`bigint`, dan `pg` mengembalikannya sebagai **string** (`"1"`), karena angka JavaScript tidak bisa
menampung semua nilai `bigint` dengan tepat. `::int` mengubahnya di database. Repository adalah tempat yang
tepat untuk urusan seperti ini, sehingga lapisan di atasnya selalu menerima angka biasa.

## Level 2

Lihat [`kunci-kode/02-layanan-pinjam.mjs`](kunci-kode/02-layanan-pinjam.mjs).

```js
function tambahHari(tanggal, hari) {
  const d = new Date(`${tanggal}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + hari);
  return d.toISOString().slice(0, 10);
}
```

`setUTCDate(35)` otomatis berpindah ke bulan berikutnya. Semua perhitungan dalam UTC supaya tidak
tergeser zona waktu (lihat catatan WIB/UTC di Kelas JavaScript bab 12).

`hariIni` diberikan dari luar, bukan memanggil `new Date()` di dalam. Itu sebabnya uji bisa mencoba
"28 November" dan "29 Desember" kapan pun dijalankan. Waktu adalah ketergantungan juga.

Semua pemeriksaan dilakukan **sebelum** perubahan pertama (`kurangiStok`). Versi ini belum memakai
transaksi, jadi masih ada celah antara pemeriksaan stok dan pengurangannya (bab 9). Di proyek bab 14,
`kurangiStok` memakai `WHERE stok > 0` dan semuanya berjalan dalam satu transaksi.

## Level 3

Lihat [`kunci-kode/03-app.mjs`](kunci-kode/03-app.mjs). Rute hanya berisi tiga langkah: validasi, panggil
layanan, kirim status. Semua error, dari validasi maupun dari layanan, berakhir di satu penangan error.
