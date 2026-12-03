# Uji unit, integrasi, dan regresi

**ID `pengujian` · Prasyarat `fungsi` dan `debug` · 40 menit**

Sebuah uji menyiapkan data, menjalankan operasi, lalu memeriksa hasil yang
dapat diamati. Uji unit memeriksa perilaku satu fungsi atau komponen kecil.
Uji integrasi memeriksa beberapa bagian yang bekerja sama. Uji regresi
menangkap perilaku lama yang rusak setelah perubahan.

```js
import assert from "node:assert/strict";
import test from "node:test";

test("stok nol menghasilkan jumlah tersedia nol", () => {
  const stocks = [0];
  const available = stocks.filter((stock) => stock > 0).length;
  assert.equal(available, 0);
});
```

`test` mendaftarkan pemeriksaan ke penguji bawaan Node. Jika nilai
aktual berbeda, `assert.equal` melempar galat dan penguji mencatat
kegagalan. Sebelum menjalankan, prediksi hasil ketika operator `>`
diganti dengan `>=`.

## Praktik dan penilaian

1. Baca [kasus rata-rata stok](../../../labs/programming/debugging/kasus-uji.mjs).
   Jalankan `node --test labs/programming/debugging/latihan.test.mjs` pada
   kode awal untuk melihat kegagalan. Jelaskan mengapa contoh stok nol
   lulus walaupun kasus lain gagal.
2. Setelah perbaikan, jalankan uji semula. Tambahkan satu kasus yang
   memuat dua nilai yang harus diabaikan.
3. Buat uji yang berfokus pada keluaran fungsi, lalu jelaskan mengapa
   perubahan nama variabel internal seharusnya tidak mengubah hasil uji.
4. Rancang uji integrasi untuk menyambungkan pembacaan berkas dengan
   fungsi penghitung. Tulis keluaran yang diharapkan untuk berkas
   valid dan nama berkas yang tidak ada.

Jika uji selalu lulus, ubah salinan kode sementara untuk memunculkan
kegagalan yang dimaksud. Periksa data uji dan pesan yang membedakan
nilai aktual dengan nilai yang diharapkan.

Lulus setelah bisa menunjukkan satu kegagalan yang dapat diulang,
perbaikan yang tepat, dan uji yang lulus pada kasus semula serta kasus
baru. Lanjut ke [uji aplikasi](../../../labs/frontend/pengujian/README.md).
