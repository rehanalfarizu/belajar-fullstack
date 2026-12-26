# Kelas JavaScript

Bab 1–8 bisa dikerjakan tanpa Kelas HTML dan CSS, karena dijalankan di terminal. Mulai bab 9 kamu
membutuhkan dasar [HTML](../05-frontend/html/README.md) dan [CSS](../05-frontend/css/README.md). Ini kelas terpenting di seluruh jalur: kemampuan memecah
masalah dibangun di sini, bukan di framework. Kerjakan bab demi bab, jangan dipercepat.

## Isi setiap bab

```
bab-06-array/
├── materi.md     1. baca: penjelasan, kode contoh, hasil asli saat kode dijalankan
├── contoh/       2. jalankan sendiri dan ubah-ubah
├── latihan/      3. kerjakan di sini
└── kunci.md      4. buka terakhir
```

Dua jenis file latihan:

- **`.js` saja** (hampir semua soal bab 1–8, serta bab 13–15): dijalankan dengan Node dari folder repo, misalnya
  `node lessons/03-javascript/bab-06-array/latihan/01-nilai.js`. Di bagian bawah file ada **uji
  otomatis**. Kerjakan sampai semua baris menampilkan `LULUS`.
- **`.html` + `.js`** (bab 9–12, sebagian bab 13): dibuka dengan Live Server, soal ada di komentar HTML,
  kode ditulis di file `.js`.

Semua kunci untuk soal ber-uji otomatis sudah dijalankan terhadap ujinya, dan semua "Hasilnya" di materi
adalah output asli kode contoh.

## Daftar bab

| Bab | Isi |
|---|---|
| [01. JavaScript pertama](bab-01-javascript-pertama/materi.md) | Browser dan Node, `console.log`, membaca error |
| [02. Variabel dan tipe data](bab-02-variabel-dan-tipe-data/materi.md) | `const`, `let`, tipe data, template string, konversi |
| [03. Operator dan percabangan](bab-03-operator-dan-percabangan/materi.md) | `===`, `&&`, `if`, ternary, `switch` |
| [04. Perulangan](bab-04-perulangan/materi.md) | `for`, akumulator, `while`, `for...of` |
| [05. Fungsi](bab-05-fungsi/materi.md) | parameter, `return`, arrow function, scope, closure |
| [06. Array](bab-06-array/materi.md) | `map`, `filter`, `find`, `reduce`, `sort` |
| [07. Objek](bab-07-objek/materi.md) | array berisi objek, destructuring, spread |
| [08. String, angka, tanggal](bab-08-string-angka-tanggal/materi.md) | method string, format Rupiah, `Date` |
| [09. DOM](bab-09-dom/materi.md) | memilih, mengubah, membuat elemen, pola render, XSS |
| [10. Event](bab-10-event/materi.md) | `addEventListener`, `input`, delegasi |
| [11. Form](bab-11-form/materi.md) | `submit`, `FormData`, validasi aksesibel |
| [12. JSON dan localStorage](bab-12-json-dan-localstorage/materi.md) | menyimpan data di browser dengan aman |
| [13. Asynchronous dan fetch](bab-13-asynchronous-dan-fetch/materi.md) | Promise, `async`/`await`, empat keadaan |
| [14. Error dan debugging](bab-14-error-dan-debugging/materi.md) | `throw`, `try`/`catch`, debugging sistematis |
| [15. Modul dan class](bab-15-modul-dan-class/materi.md) | `import`/`export`, `class`, properti privat |
| [16. Proyek: perpustakaan interaktif](../../projects/beginner/perpustakaan-javascript/materi.md) | proyek berkelanjutan |
| [17. Proyek latihan](../../labs/programming/javascript/materi.md) | 10 soal panjang dengan kunci |
| [18. Proyek mandiri](../../projects/beginner/kas-javascript/materi.md) | pencatat kas untuk usaha nyata |

Sambil berjalan, kerjakan juga [modul logika](../../labs/programming/logika/README.md): setiap bab
menyebut soal mana yang cocok.

Waktu yang disarankan: bab 1–5 satu minggu, bab 6–8 satu minggu, bab 9–12 satu minggu, bab 13–15 satu
minggu, bab 16–18 satu sampai dua minggu.

## Bukti lulus

Diberi potongan kode 15 baris, kamu bisa menulis output-nya di kertas sebelum dijalankan, dan bisa
menjelaskan `map`, `filter`, `reduce`, dan `async`/`await` dengan contoh buatan sendiri.
