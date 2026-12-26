# Bab 1. JavaScript Pertama

**Tujuan.** Jalankan kode yang sama di Node.js dan peramban, lalu tunjukkan
di mana keluaran bisa dibaca. Pakai Node.js dulu jika kamu baru mempelajari
HTML. Saat ada galat, temukan berkas, nomor baris, dan operasi yang gagal.

**Sebelum berlatih.** Pastikan kamu sudah mencoba
[menjalankan program dari terminal](../../00-computing-fundamentals/terminal.md).
Prediksi satu baris keluaran sebelum menekan Enter.

> Prasyarat: bisa menjalankan `node` dari terminal. Belum belajar HTML? Lewati bagian 1.2 dan Level 2
> dulu, lalu kembali setelah [Kelas HTML](../../05-frontend/html/README.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

HTML = isi, CSS = tampilan, **JavaScript = perilaku**: menghitung, memeriksa isian, menyimpan data,
mengambil data dari server, mengubah halaman tanpa memuat ulang.

Kelas ini paling penting di seluruh jalur. Framework (React, Vue, Laravel) berganti setiap beberapa tahun,
tapi kemampuan memecah masalah dengan variabel, percabangan, perulangan, dan fungsi dipakai seumur karier.

## 1.1 Dua tempat menjalankan JavaScript

| Tempat | Cara | Dipakai untuk |
|---|---|---|
| **Browser** | `<script>` di HTML, hasil di DevTools → Console | Mengubah halaman (bab 9–13) |
| **Node.js** | `node nama-file.js` di terminal | Logika murni, server (Kelas Node) |

Bab 2–8 berisi logika murni, jadi latihannya dijalankan dengan Node: lebih cepat, dan ada **uji otomatis**
yang langsung memberi tahu benar atau salah. Cek Node sudah terpasang: buka terminal, ketik `node --version`.

## 1.2 Di browser

Kode: `contoh/01-halo.html` dan `contoh/01-halo.js`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>JavaScript Pertama</title>
  <script src="01-halo.js" defer></script>
</head>
<body>
  <h1>Buka Console</h1>
  <p>Tekan F12, lalu pilih tab Console.</p>
</body>
</html>
```

```js
// Baris yang diawali // adalah komentar: tidak dijalankan
console.log("Halo dari JavaScript");
console.log(2 + 3);
console.log("2" + "3");
```

### Penjelasan kode

| Kode | Arti |
|---|---|
| `<script src="01-halo.js" defer></script>` | Di `head`: muat file JavaScript. `defer` = jalankan **setelah** HTML selesai dibaca, supaya elemen halaman sudah ada saat kode berjalan. |
| `// ...` | Komentar satu baris. Komentar beberapa baris: `/* ... */`. |
| `console.log(...)` | Cetak ke Console. Alat paling sering dipakai untuk melihat isi program. |
| `"Halo dari JavaScript"` | Teks (*string*), selalu di dalam tanda kutip. |
| `2 + 3` | Angka dijumlahkan. |
| `"2" + "3"` | Dua teks **disambung**, bukan dijumlahkan. |

### Hasilnya

Buka dengan Live Server, tekan F12 → Console:

```
Halo dari JavaScript
5
23
```

Hasil `"2" + "3"` adalah `23`, bukan `5`. Ini salah satu kejutan pertama JavaScript, dan alasan kenapa tipe
data (bab 2) penting.

## 1.3 Di Node.js

Dari folder repo, jalankan:

```bash
node lessons/03-javascript/bab-01-javascript-pertama/contoh/01-halo.js
```

Hasilnya sama, tapi muncul di terminal. (Untuk array dan objek, tampilan di Console browser sedikit berbeda
dari Node: browser menampilkannya bisa diklik untuk dibuka. Isinya tetap sama. Semua contoh "Hasilnya" di
kelas ini diambil dari Node.) File `.js` yang sama bisa berjalan di dua tempat, selama
tidak menyentuh halaman (`document`), karena Node tidak punya halaman.

## 1.4 Membaca error

Kode: `contoh/02-error.js`

```js
console.log("Baris pertama jalan");
console.lgo("Salah ketik nama fungsi");
console.log("Baris ketiga tidak pernah jalan");
```

### Hasilnya (`node contoh/02-error.js`)

```
Baris pertama jalan
02-error.js:2
console.lgo("Salah ketik nama fungsi");
        ^

TypeError: console.lgo is not a function
```

Cara membaca:

1. **Jenis error**: `TypeError`.
2. **Pesannya**: `console.lgo is not a function`, artinya `lgo` tidak ada (salah ketik `log`).
3. **Lokasinya**: baris di atas pesan menunjukkan file dan nomor baris (`02-error.js:2`).
4. Baris 1 sudah tercetak, baris 3 **tidak pernah jalan**: program berhenti di error pertama.

Di browser, pesan yang sama muncul merah di Console, dengan tautan ke baris yang salah.

### Dua waktu munculnya error

| Jenis | Kapan ditemukan | Akibatnya |
|---|---|---|
| Error penulisan: `SyntaxError` | **Sebelum** program jalan, saat Node membaca seluruh file | **Tidak ada** baris yang jalan, termasuk baris pertama |
| Error saat berjalan: `TypeError`, `ReferenceError` | Saat baris yang salah dijalankan | Baris di atasnya sudah jalan, baris di bawahnya tidak |

Contoh `SyntaxError` adalah lupa menutup kurung atau tanda kutip. Karena itu, `SyntaxError` di baris terakhir
muncul lebih dulu daripada `TypeError` di baris kedua.

**Kebiasaan terpenting di kelas ini: baca pesan error sampai habis sebelum mengubah apa pun.** Hampir
selalu pesan itu sudah memberi tahu masalahnya.

## Kesalahan umum

- Lupa tanda kutip pada teks: `console.log(Halo)` menghasilkan `ReferenceError: Halo is not defined`.
- `<script>` tanpa `defer` di `head`, lalu kode tidak menemukan elemen halaman (bab 9).
- Menjalankan `node` dari folder yang salah: `Cannot find module`. Cek folder dengan `pwd`. Perintah
  ini berlaku di PowerShell, Mac, dan Linux.
- Langsung mengubah kode secara acak saat error, tanpa membaca pesannya.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

- File `.js` tanpa pasangan `.html` dijalankan dengan Node dari folder repo, misalnya `node lessons/03-javascript/bab-01-javascript-pertama/latihan/01-....js`. Di bagian bawah file ada **uji otomatis**: kerjakan sampai semua baris menampilkan `LULUS`. Jangan ubah bagian uji.
- File `.html` dibuka dengan **Open with Live Server**, dan JavaScript-nya ditulis di file `.js` dengan nama yang sama.
- Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.js`](latihan/00-pemanasan.js)

Ketik ulang `contoh/01-halo.js` di file ini tanpa salin-tempel, lalu jalankan dengan Node.

**Selesai kalau:**
- [x] Output sama dengan contoh.

### Level 1: Kartu nama di console

File: [`latihan/01-kartu-nama.js`](latihan/01-kartu-nama.js)

Cetak kartu nama dirimu dengan `console.log`, satu baris per isi: nama, program studi, kampus, dan satu kalimat tujuan belajar. Lalu cetak hasil `10 + 5`, `"10" + 5`, dan `10 - "5"`. Tebak dulu ketiganya di `jawaban.md` sebelum menjalankan.

**Selesai kalau:**
- [x] Kartu nama tercetak.
- [x] Tiga tebakan ditulis sebelum dijalankan, lalu dicocokkan.

### Level 2: JavaScript di halaman

File: [`latihan/02-halaman.html`](latihan/02-halaman.html) dan [`latihan/02-halaman.js`](latihan/02-halaman.js)

File `02-halaman.html` sudah memuat `02-halaman.js`. Di file `.js`, cetak ke Console: judul halaman (`document.title`), lebar jendela (`window.innerWidth`), dan tanggal sekarang (`new Date()`). Coba juga jalankan file `.js` itu dengan Node, lalu jelaskan di `jawaban.md` kenapa error.

**Selesai kalau:**
- [ ] Tiga nilai tercetak di Console browser.
- [ ] Penjelasan error di Node ditulis.

### Level 3: Detektif error

File: [`latihan/03-detektif.js`](latihan/03-detektif.js)

Salin kode di bawah ke file ini. Jalankan, baca errornya, perbaiki **satu** kesalahan, jalankan lagi. Ulangi sampai semua baris tercetak. Catat di `jawaban.md` setiap error: jenis, pesan, nomor baris, dan perbaikannya.

```js
console.log("Mulai");
console.log(Selesai);
console.Log("Tengah");
console.log("Akhir";
```

**Selesai kalau:**
- [x] Ketiga kesalahan diperbaiki satu per satu.
- [x] Tiga error tercatat lengkap.

## Ringkasan

- JavaScript berjalan di browser (`<script defer>`) dan di Node (`node file.js`).
- `console.log` untuk melihat isi program.
- Error: baca jenis, pesan, dan nomor barisnya. Program berhenti di error pertama, dan `SyntaxError`
  mencegah seluruh program jalan.

Berikutnya: [Bab 2. Variabel dan tipe data](../bab-02-variabel-dan-tipe-data/materi.md)
