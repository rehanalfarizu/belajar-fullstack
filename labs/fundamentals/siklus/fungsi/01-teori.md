# Teori — Membungkus langkah menjadi fungsi

**Setelah membaca ini kamu bisa** membuat fungsi yang menerima masukan, menyerahkan
hasil, dan dipakai ulang oleh fungsi lain.

## Masalahnya

Rumus yang sama dipakai di tiga tempat. Saat rumusnya berubah, kamu harus
memperbaiki tiga tempat dan mudah melewatkan satu. Fungsi membuat rumus itu cukup
ditulis sekali.

## Gambaran

```text
            ┌──────────────────────────┐
 25 ──────► │ keFahrenheit(celsius)    │ ──────► 77
 argumen    │ return celsius * 1.8 + 32│   nilai kembali
            └──────────────────────────┘
```

| Istilah | Arti sederhana |
|---|---|
| Parameter | Nama untuk masukan, ditulis saat **membuat** fungsi |
| Argumen | Nilai yang diberikan saat **memanggil** fungsi |
| `return` | Menyerahkan hasil, lalu mengakhiri fungsi |
| Nilai kembali | Hasil yang diterima pemanggil |
| *Scope* (cakupan) | Bagian kode tempat sebuah nama bisa dipakai |

## Contoh lengkap

```js
function keFahrenheit(celsius) {
  const hasil = celsius * 1.8 + 32;
  return hasil;
}

const suhu = keFahrenheit(25);
console.log(suhu);
console.log(keFahrenheit(0));
```

Hasilnya:

```text
77
32
```

Urutannya untuk `keFahrenheit(25)`:

1. Parameter `celsius` diisi 25.
2. `hasil` dihitung menjadi 77.
3. `return` menyerahkan 77 dan fungsi selesai.
4. 77 disimpan di `suhu`.

Membuat fungsi **belum** menjalankannya. Isinya baru berjalan saat dipanggil dengan
tanda kurung.

## Tanpa `return`, hasilnya `undefined`

```js
function hanyaMencetak(nilai) {
  console.log(nilai);
}

const diterima = hanyaMencetak(5);
console.log(diterima);
```

Hasilnya:

```text
5
undefined
```

Angka 5 memang tampil, tetapi pemanggil tidak menerima apa-apa. Uji otomatis
memeriksa nilai kembali, jadi tulisan di terminal tidak dihitung sebagai jawaban.

## Nilai bawaan parameter

```js
function sapa(nama, tanda = "!") {
  return `Halo ${nama}${tanda}`;
}

console.log(sapa("Rani"));
console.log(sapa("Rani", "?"));
```

Hasilnya:

```text
Halo Rani!
Halo Rani?
```

Nilai bawaan dipakai hanya kalau argumennya tidak diberikan atau `undefined`. Angka
0 tetap dianggap diberikan.

## Fungsi yang memakai fungsi lain

Pecah pekerjaan supaya setiap fungsi punya satu tugas:

```js
function luas(panjang, lebar) {
  return panjang * lebar;
}

function labelRuang(panjang, lebar) {
  return `Luas: ${luas(panjang, lebar)} m2`;
}

console.log(labelRuang(3, 4));
```

Hasilnya:

```text
Luas: 12 m2
```

`luas` disebut fungsi pembantu. Ia bisa diuji sendiri dan dipakai di tempat lain.
Memecah program menjadi bagian seperti ini disebut **modularisasi**.

## Cakupan nama

```js
const batas = 30;

function cek() {
  const batas = 10;
  return batas;
}

console.log(cek());
console.log(batas);
```

Hasilnya:

```text
10
30
```

Ada dua variabel bernama `batas`. Yang dibuat di dalam fungsi hanya berlaku di dalam
fungsi itu, dan tidak mengubah yang di luar.

## Kesalahan yang sering terjadi

| Gejala | Penyebab | Cara memeriksa |
|---|---|---|
| Hasilnya `undefined` padahal ada angka di terminal | Memakai `console.log`, belum `return` | Cari `return` di fungsi |
| Kode setelah `return` tidak jalan | Fungsi sudah selesai di `return` | Pindahkan kodenya ke atas |
| `... is not defined` | Memakai nama dari dalam fungsi lain | Kirim sebagai argumen atau lewat `return` |
| Tampil `[Function: luas]` | Lupa tanda kurung saat memanggil | Tulis `luas(3, 4)` |

## Coba utak-atik

Buat berkas `progress/workspace/praktik/coba.mjs` untuk bereksperimen. Pakai contoh `keFahrenheit` di atas.
Salin kodenya ke berkas itu, lalu jalankan dengan
`node progress/workspace/praktik/coba.mjs`.

Ubah **satu hal** setiap kali. Tulis tebakanmu, jalankan, lalu kembalikan kodenya
seperti semula sebelum percobaan berikutnya.

| Percobaan | Tebak dulu |
|---|---|
| 1. Hapus baris `return hasil;` | Apa yang diterima `suhu`? |
| 2. Ganti `keFahrenheit(25)` menjadi `keFahrenheit()` | Berapa hasilnya kalau argumennya tidak ada? |
| 3. Tambahkan `console.log(hasil);` di baris paling bawah | Apakah `hasil` bisa dibaca dari luar? |

<details>
<summary>Hasil percobaan</summary>

1. `undefined`, di kedua baris. Hitungannya tetap berjalan, tetapi hasilnya tidak diserahkan.
2. `NaN`, karena `undefined` tidak bisa dihitung.
3. Tidak. Muncul `ReferenceError`, karena `hasil` hanya ada di dalam fungsi.

</details>

Terakhir, buat satu percobaanmu sendiri. Tulis apa yang kamu ubah dan apa yang kamu
pelajari darinya.

## Cek paham

Pada `function tambah(a, b)` dan `tambah(2, 5)`, mana parameter dan mana argumen?

<details>
<summary>Jawaban</summary>

`a` dan `b` adalah parameter. `2` dan `5` adalah argumen.

</details>

## Hasil nyata: pemantau suhu, bagian 7

Rapikan `ringkasan.mjs` dari bagian 6 **tanpa mengubah hasilnya**. Buat tiga fungsi:

| Fungsi | Masukan | Nilai kembali |
|---|---|---|
| `hitungRataRata` | array suhu | satu angka |
| `cariTertinggi` | array suhu | satu angka |
| `statusSuhu` | satu suhu | `"dingin"`, `"normal"`, atau `"panas"` |

Tambahkan satu baris baru di akhir: `Status tertinggi: panas`.

**Selesai kalau** empat baris lama tetap sama, baris baru muncul, dan ketiga fungsi
tidak memakai `console.log`.

## Sebelum mengerjakan latihan

Semua angka pada latihan adalah bilangan bulat 0 atau lebih. Untuk pembulatan, sisa
bagi, dan batas minimum nol, lihat lagi alat hitung di
[teori berpikir](../berpikir/01-teori.md).

Lanjut ke [contoh kode](02-contoh/contoh.mjs). Penjelasan lebih dalam ada di
[materi lengkap](../../../../lessons/03-javascript/bab-05-fungsi/materi.md).
