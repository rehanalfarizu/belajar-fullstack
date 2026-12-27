# Mulai di sini

Halaman ini adalah sesi pertama, yaitu langkah 1. Untuk melihat semua langkah secara
berurutan, buka [00-MULAI-DI-SINI](00-MULAI-DI-SINI/README.md).

## Langkah sekarang

Sesi pertama tentang **argumen terminal**. Targetnya adalah menjelaskan
kenapa program menampilkan hasil berbeda saat kamu memberi masukan.

### Pahami

Pada perintah `node contoh.mjs Nisa`, `node` menjalankan berkas
`contoh.mjs`. `Nisa` adalah argumen, yaitu masukan yang kamu berikan
lewat terminal. JavaScript membaca argumen pertama itu lewat
`process.argv[2]`. Kalau kamu tidak memberi argumen, nilainya `undefined`.

### Coba

Tebak baris pertama yang akan muncul untuk masing-masing perintah.
Jalankan keduanya di terminal, lalu bandingkan dengan tebakanmu.

```bash
node labs/fundamentals/siklus/komputer/02-contoh/contoh.mjs
node labs/fundamentals/siklus/komputer/02-contoh/contoh.mjs malam
```

### Kerjakan

Di Explorer **Kerjakan**, buka **praktik → komputer → terbimbing.mjs**.
Kalau berkasnya belum ada, jalankan `npm run belajar -- praktik komputer`.

Isi bagian TODO. Untuk masukan `Nisa`, fungsi harus mengembalikan teks
`Sesi: Nisa`. Jalankan uji untuk memeriksa hasilmu.

```bash
npm run belajar -- uji komputer terbimbing
```

Sesi ini cukup ketika uji lulus dan kamu bisa menjelaskan apa yang
berubah saat argumen ditambahkan. Setelah itu, buka
[latihan mandiri](labs/fundamentals/siklus/komputer/06-latihan-mandiri/README.md).

<details>
<summary>Tampilan VS Code dan sesi berikutnya</summary>

Untuk membuka tampilan belajar, pilih **File → Open Workspace from File…**
dan buka [Belajar.code-workspace](Belajar.code-workspace). **Pahami dan
coba** berisi panduan ini. **Kerjakan** berisi berkas yang kamu edit.
Untuk melihat semua materi dan alat, buka folder utama sebagai folder
biasa di VS Code.

Jalankan `npm run belajar` dari terminal folder utama untuk melihat sesi
terakhir. Gunakan `npm run belajar -- pilih ID` untuk memilih kegiatan.

[Peta belajar](LEARNING-ROADMAP.md) menunjukkan urutan utama. Di
[kurikulum](CURRICULUM.md) ada ID, prasyarat, dan bukti yang dibutuhkan.

</details>

## Aturan memakai AI

Coba sendiri. Kalau buntu, tunjukkan apa yang kamu harapkan dan apa yang
muncul, lalu minta satu petunjuk. [Aturan belajar](LEARNING-RULES.md)
