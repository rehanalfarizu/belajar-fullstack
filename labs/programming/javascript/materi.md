# Bab 17. Proyek Latihan

> Prasyarat: [Bab 16](../../../projects/beginner/perpustakaan-javascript/materi.md). Isinya 10 soal yang lebih panjang, dijalankan dengan Node.

## Isi folder

```
bab-17-proyek-latihan/
├── materi.md      ← kamu di sini
├── soal/          1. baca soalnya
├── latihan/       2. kerjakan di sini: file starter berisi TODO
└── kunci.md       3. penjelasan jawaban per bagian soal, buka setelah mencoba
```

## Daftar soal

| No | Soal | File yang kamu isi | Memakai bab |
|---|---|---|---|
| 01 | [Kalkulator sederhana](soal/01-kalkulator-sederhana.md) | [`latihan/01-kalkulator-sederhana.js`](latihan/01-kalkulator-sederhana.js) | 2, 3, 5 |
| 02 | [Cek bilangan](soal/02-cek-bilangan.md) | [`latihan/02-cek-bilangan.js`](latihan/02-cek-bilangan.js) | 3, 4 |
| 03 | [FizzBuzz](soal/03-fizzbuzz.md) | [`latihan/03-fizzbuzz.js`](latihan/03-fizzbuzz.js) | 3, 4 |
| 04 | [Manipulasi array](soal/04-array-manipulation.md) | [`latihan/04-array-manipulation.js`](latihan/04-array-manipulation.js) | 6 |
| 05 | [Todo list di terminal](soal/05-todo-list-cli.md) | [`latihan/05-todo-list-cli.js`](latihan/05-todo-list-cli.js) | 6, 7 |
| 06 | [Objek dan destructuring](soal/06-object-destructuring.md) | [`latihan/06-object-destructuring.js`](latihan/06-object-destructuring.js) | 7 |
| 07 | [Callback dan higher-order function](soal/07-callback-higher-order.md) | [`latihan/07-callback-higher-order.js`](latihan/07-callback-higher-order.js) | 5, 6 |
| 08 | [Async dan await](soal/08-async-await.md) | [`latihan/08-async-await.js`](latihan/08-async-await.js) | 13 |
| 09 | [Class dan OOP](soal/09-class-oop.md) | [`latihan/09-class-oop.js`](latihan/09-class-oop.js) | 15 |
| 10 | [Error handling](soal/10-error-handling.md) | [`latihan/10-error-handling.js`](latihan/10-error-handling.js) | 14 |

Soal 01–07 bisa dikerjakan setelah bab 8 sebagai latihan tambahan. Soal 08–10 setelah bab yang
bersangkutan.

## Cara mengerjakan satu soal

1. Baca soal sampai habis, termasuk contoh keluaran yang diharapkan.
2. Tutup soal. Tulis langkahnya dalam bahasa biasa (*pseudocode*) di jurnal.
3. Isi `TODO` di file `latihan/`, jalankan dengan `node`, bandingkan dengan keluaran yang diharapkan.
4. Coba masukan aneh: kosong, negatif, sangat besar, bukan angka.
5. Baru bandingkan dengan `kunci.md`.

## Latihan logika

Selain soal di atas, kerjakan [modul logika](../logika/README.md): 20 soal dengan
uji otomatis, dari kondisi sampai kasus dunia kerja. Ini yang paling sering mirip tes coding saat melamar.

## Siap lanjut ke TypeScript dan backend?

Centang dengan jujur. "Bisa" artinya tanpa melihat kunci dan tanpa AI.

- [ ] Diberi potongan kode 15 baris, aku bisa menulis output-nya di kertas sebelum dijalankan
- [ ] Aku bisa menjelaskan `map`, `filter`, `reduce`, dan `async`/`await` dengan contoh buatan sendiri
- [ ] Aku memakai pola data → render, dan tidak memakai `innerHTML` untuk data pengguna
- [ ] Aku bisa mengambil data dengan `fetch` dan menangani empat keadaan
- [ ] Aku mencari bug dengan dugaan dan bukti (log atau breakpoint), bukan menebak acak
- [ ] Aku memisahkan logika murni dari DOM, dan bisa mengujinya dengan Node
- [ ] Modul logika minimal tahap 1–3 selesai

Berikutnya: [Bab 18. Proyek mandiri](../../../projects/beginner/kas-javascript/materi.md)
