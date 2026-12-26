# Teori — Memecah masalah sebelum menulis kode

**Setelah membaca ini kamu bisa** mengubah permintaan menjadi langkah yang jelas,
lalu membuktikannya dengan contoh angka sebelum mengetik kode.

## Masalahnya

"Beri tahu kalau ruangan panas." Kalimat ini belum bisa diprogram. Berapa derajat
yang disebut panas? Kalau tepat di batasnya bagaimana? Komputer tidak menebak,
jadi kamu harus menjawabnya lebih dulu.

## Gambaran

```text
permintaan ──► masukan, aturan, keluaran ──► pseudocode ──► tabel telusur ──► kode
```

| Istilah | Arti sederhana |
|---|---|
| Masukan | Data yang diterima, misalnya suhu 31 |
| Aturan | Keputusan yang berlaku, misalnya lebih dari 30 berarti panas |
| Keluaran | Hasil yang diharapkan, misalnya `"panas"` |
| Kontrak | Kesepakatan lengkap tentang masukan, aturan, dan keluaran |
| Pseudocode | Langkah program dalam bahasa sehari-hari |
| Nilai batas | Angka tempat hasilnya berubah |

## Contoh: dari permintaan ke langkah

Permintaan: "Beri tahu kalau suhu lebih dari 30 derajat."

- Masukan: satu angka suhu.
- Aturan: lebih dari 30 berarti panas. Tepat 30 belum panas.
- Keluaran: teks `"panas"` atau `"aman"`.

```text
terima suhu
jika suhu lebih dari 30:
  hasilnya "panas"
selain itu:
  hasilnya "aman"
```

Tabel telusur menguji langkah itu tanpa komputer:

| Suhu | Lebih dari 30? | Hasil | Kenapa dicoba |
|---:|---|---|---|
| 29 | tidak | aman | tepat sebelum batas |
| 30 | tidak | aman | persis di batas |
| 31 | ya | panas | tepat setelah batas |

Tiga angka ini cukup untuk menemukan salah tulis "lebih dari" menjadi "lebih dari
atau sama dengan". Angka 10 dan 90 tidak akan menunjukkannya.

## Alat hitung: pembagian yang tidak pas

Misalnya ada 14 sensor dan satu kotak memuat 5 sensor. `14 / 5` adalah `2.8`.
Jawaban yang benar bergantung pada pertanyaannya:

| Pertanyaan | Alat | Hasil |
|---|---|---:|
| Berapa kotak yang terisi penuh? | `Math.floor(14 / 5)`, bulatkan ke bawah | 2 |
| Berapa sensor yang tersisa di luar kotak penuh? | `14 % 5`, sisa pembagian | 4 |
| Berapa kotak supaya semua sensor masuk? | `Math.ceil(14 / 5)`, bulatkan ke atas | 3 |

```js
console.log(Math.floor(14 / 5));
console.log(14 % 5);
console.log(Math.ceil(14 / 5));
console.log(Math.max(0, 3 - 5));
```

Hasilnya:

```text
2
4
3
0
```

`Math.max(0, ...)` mengambil angka terbesar. Di baris terakhir, `3 - 5` adalah
`-2`, lalu diganti 0. Ini berguna kalau jumlah tidak masuk akal bernilai negatif.

## Mengembalikan dua jawaban sekaligus

Kadang satu pertanyaan punya dua jawaban. Gabungkan dalam **objek**, yaitu
kumpulan nilai yang masing-masing diberi nama:

```js
const laporan = { suhuTertinggi: 34, suhuTerendah: 26 };
console.log(laporan.suhuTertinggi);
```

Hasilnya:

```text
34
```

## Kesalahan yang sering terjadi

| Gejala | Penyebab | Cara memeriksa |
|---|---|---|
| Hasil kurang satu | Memakai bulat ke bawah padahal butuh menampung semua | Coba angka yang tidak habis dibagi |
| Hasil salah hanya di satu angka | Aturan di nilai batas belum jelas | Uji sebelum, tepat, dan sesudah batas |
| Bingung mulai menulis kode | Kontraknya belum ditulis | Isi masukan, aturan, keluaran dulu |

## Coba utak-atik

Buat berkas `progress/workspace/praktik/coba.mjs` untuk bereksperimen. Pakai contoh pembagian 14 sensor di atas.
Salin kodenya ke berkas itu, lalu jalankan dengan
`node progress/workspace/praktik/coba.mjs`.

Ubah **satu hal** setiap kali. Tulis tebakanmu, jalankan, lalu kembalikan kodenya
seperti semula sebelum percobaan berikutnya.

| Percobaan | Tebak dulu |
|---|---|
| 1. Ganti semua `14` menjadi `15` | Kapan bulat ke bawah dan ke atas memberi hasil sama? |
| 2. Ganti semua `14` menjadi `4` | Berapa kotak yang penuh? Berapa kotak yang dibutuhkan? |
| 3. Ganti `3 - 5` menjadi `5 - 3` | Apakah `Math.max` masih mengubah hasilnya? |

<details>
<summary>Hasil percobaan</summary>

1. Hasilnya 3, 0, dan 3. Keduanya sama kalau angkanya habis dibagi.
2. Hasilnya 0, 4, dan 1. Tidak ada kotak penuh, tetapi tetap butuh satu kotak.
3. Tidak. Hasilnya 2, karena 2 sudah lebih besar dari 0.

</details>

Terakhir, buat satu percobaanmu sendiri. Tulis apa yang kamu ubah dan apa yang kamu
pelajari darinya.

## Cek paham

Satu perjalanan lift memuat 6 orang. Ada 13 orang. Berapa perjalanan yang
dibutuhkan, dan alat mana yang dipakai?

<details>
<summary>Jawaban</summary>

Tiga perjalanan, dengan pembulatan ke atas (`Math.ceil`). Dua perjalanan hanya
memuat 12 orang, jadi satu orang tertinggal.

</details>

## Hasil nyata: pemantau suhu, bagian 2

Bagian ini belum memakai kode. Buat `progress/workspace/pemantau-suhu/rencana.md`
dan tentukan aturan alarm berikut:

- di bawah 18 derajat: dingin;
- 18 sampai 30 derajat: normal;
- di atas 30 derajat: panas.

Tulis masukan, aturan, keluaran, pseudocode, dan tabel telusur untuk **enam**
suhu: 17, 18, 19, 29, 30, dan 31.

**Selesai kalau** orang lain bisa menentukan hasil keenam suhu hanya dari
tulisanmu. Rencana ini menjadi kode di materi `kondisi`.

## Sebelum mengerjakan latihan

Pada latihan, semua jumlah adalah bilangan bulat 0 atau lebih. Kapasitas selalu
lebih dari 0, jadi kamu tidak perlu menangani pembagian dengan nol.

Lanjut ke [contoh kode](02-contoh/contoh.mjs). Penjelasan lebih dalam ada di
[materi lengkap](../../../../lessons/01-computational-thinking/dekomposisi.md).
