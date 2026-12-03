# Laboratorium algoritma — Ringkasan stok

**ID `algoritma` · Kesulitan 3 · Prasyarat `koleksi` · 45 menit**

Petugas perpustakaan perlu tahu jumlah judul, jumlah judul habis, jumlah
eksemplar, dan total eksemplar per kategori. Pecah tugas menjadi empat
penghitung, lalu cek bagaimana tiap penghitung berubah untuk satu buku.

## Kontrak fungsi

Isi [kode awal](latihan.mjs) dengan fungsi `summarizeStock(records)`. Masukan
berupa array objek dengan `title`, `category`, dan `stock`. Setiap baris
mewakili satu judul. Stok berupa bilangan bulat nonnegatif. Masukan sudah
divalidasi di pemanggil dan totalnya muat di bilangan bulat aman JavaScript.

```js
summarizeStock([
  { title: "A", category: "fiksi", stock: 2 },
  { title: "B", category: "fiksi", stock: 0 },
  { title: "C", category: "sains", stock: 3 },
]);
// { titles: 3, outOfStock: 1, units: 5, byCategory: { fiksi: 2, sains: 3 } }
```

Daftar kosong menghasilkan semua penghitung nol dan kategori kosong.
Kategori yang stok totalnya nol tetap muncul. Jaga agar array dan
objek masukan tetap utuh. Coba satu kali lintasan atas array.

## Cara mengerjakan

1. Buat tabel telusur untuk tiga baris contoh. Catat empat hasil setiap putaran.
2. Isi fungsi sendiri. Jalankan uji dari folder utama.

   ```bash
   node --test labs/fundamentals/stock-summary/latihan.test.mjs
   ```

3. Tambahkan satu uji dengan kategori yang diulang. Jelaskan bagaimana kode
   membedakan kategori yang belum pernah dilihat dari kategori berjumlah nol.

Jika kelompok kategori salah, periksa nilai sebelumnya di setiap putaran.
Pakai `Map` untuk menyimpan jumlah per kunci selama perulangan, lalu ubah
menjadi objek saat mengembalikan hasil. Jika masih buntu, jalankan kasus
dua judul dalam satu kategori terlebih dahulu.

Kegiatan selesai ketika seluruh uji latihan lulus dan kamu bisa menjelaskan
mengapa mengubah urutan baris tidak mengubah jumlah. Catat hasil tes dan
ketergantungan pada bentuk masukan. [Solusi acuan](acuan.mjs)
