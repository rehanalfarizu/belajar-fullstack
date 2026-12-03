# Komputer, berkas, proses, dan terminal

**ID `komputer` · 25–35 menit · Tanpa prasyarat**

Untuk mulai belajar, ikuti [Sesi 1 · Terminal dan argumen](../../labs/fundamentals/siklus/komputer/README.md).
Gunakan halaman ini jika ingin mendalami kenapa perintah terminal bekerja.

Setelah sesi ini, kamu bisa menunjukkan berkas yang dijalankan, program yang
menjalankannya, lokasi kerja proses, dan keluaran yang muncul. Kemampuan ini
dipakai setiap kali perintah mengatakan berkasnya tidak ditemukan.

## Apa yang terjadi saat kamu menekan Enter?

Terminal menampilkan tempat mengetik. Shell membaca perintah yang kamu ketik.
Saat menerima `node nama-berkas.mjs`, shell mencari executable `node` melalui
jalur pencarian `PATH`. Sistem operasi menjalankan proses Node.js dengan
argumen tersebut. Proses berjalan dengan direktori kerja, akses ke berkas,
dan saluran keluaran masing-masing.

Kode tersimpan sebagai berkas di penyimpanan. Saat dijalankan, Node membaca
berkas dan memakai memori untuk menyimpan data yang sedang diproses. CPU
menjalankan instruksi mesin yang digunakan Node. Nama berkas, direktori
kerja proses, dan nilai variabel adalah tiga hal yang harus diperiksa sendiri.

```text
ketikan → shell → proses Node.js → baca berkas → keluaran terminal
```

## Baca, prediksi, lalu jalankan

Buka [contoh eksekusi](../../labs/fundamentals/stock-summary/contoh-eksekusi.mjs).
Buat tabel berisi direktori tempat kamu berada, nilai `name`, dan dua baris
yang kamu perkirakan akan tercetak. Jalankan dari folder utama repositori.

```bash
pwd
node --version
node labs/fundamentals/stock-summary/contoh-eksekusi.mjs
node labs/fundamentals/stock-summary/contoh-eksekusi.mjs Nisa
```

| Langkah | Nilai atau operasi |
|---|---|
| Node mulai | `process.argv` berisi jalur Node, jalur berkas, lalu argumen tambahan |
| Baca argumen | Indeks 2 belum terisi pada perintah pertama. Nilai bawaan menjadi `Pelajar`. |
| Tampilkan hasil | Baris pertama berbunyi `Halo, Pelajar.`. Baris kedua menunjukkan direktori kerja. |
| Ulangi dengan argumen | Baris pertama berubah menjadi `Halo, Nisa.`. Direktori kerjanya tetap. |

## Praktik dan penilaian

1. Pindah ke `labs/fundamentals/stock-summary` dengan `cd` dan jalankan
   `node contoh-eksekusi.mjs Rani`. Prediksi dua barisnya.
2. Buat berkas baru di folder latihanmu. Tampilkan nama dari argumen, lalu
   tampilkan nama cadangan bila argumen kosong. Buktikan dua cabang itu.
3. Beri perintah yang menunjuk nama berkas yang keliru. Jelaskan dari pesan
   galat apakah proses Node sempat berjalan. Periksa `pwd` dan `ls`,
   lalu betulkan jalur yang diberikan.
4. Jawab tanpa melihat catatan. Apa bedanya terminal, Node.js, proses, dan
   berkas JavaScript? Mengapa `process.cwd()` berubah setelah `cd`?

Lulus setelah bisa menjalankan contoh dari dua direktori dan menjelaskan
perbedaan hasilnya. Catat bukti dengan ID `komputer`. Lanjutkan ke
[berpikir komputasional](../01-computational-thinking/dekomposisi.md) dan
[Git](git/README.md).

Jika proses gagal bahkan sebelum berkas dibaca, lihat
[galat lingkungan dan jalur](../../troubleshooting/README.md).
