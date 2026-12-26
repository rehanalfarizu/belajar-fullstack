# Teori — Mengulang pekerjaan untuk banyak data

**Setelah membaca ini kamu bisa** memproses satu daftar angka, menyimpan hasil
sementara, dan menelusuri setiap putaran di kertas.

## Masalahnya

Sensor mengirim suhu setiap menit. Dalam sehari ada 1.440 angka. Menulis satu baris
kode untuk setiap angka tidak mungkin, jadi langkah yang sama harus diulang.

## Gambaran

```text
daftar: [3, 5, 2]          total = 0

putaran 1: ambil 3   ──►   total = 0 + 3 = 3
putaran 2: ambil 5   ──►   total = 3 + 5 = 8
putaran 3: ambil 2   ──►   total = 8 + 2 = 10
daftar habis         ──►   selesai, total = 10
```

| Istilah | Arti sederhana |
|---|---|
| Array | Daftar nilai yang berurutan, ditulis dengan `[ ]` |
| Indeks | Nomor posisi di array, **dimulai dari 0** |
| Putaran | Satu kali isi perulangan dijalankan |
| Akumulator | Variabel penyimpan hasil sementara, seperti `total` |

## Contoh: `for...of` mengambil nilainya langsung

```js
const daftar = [3, 5, 2];
let total = 0;

for (const angka of daftar) {
  total += angka;
  console.log(`ambil ${angka}, total ${total}`);
}

console.log(`akhir ${total}`);
```

Hasilnya:

```text
ambil 3, total 3
ambil 5, total 8
ambil 2, total 10
akhir 10
```

- `total` dibuat **sebelum** perulangan. Kalau dibuat di dalam, nilainya kembali ke 0
  di setiap putaran.
- `total` memakai `let` karena isinya berganti.
- `total += angka` adalah singkatan dari `total = total + angka`.
- Untuk daftar kosong, isi perulangan tidak pernah dijalankan dan `total` tetap 0.

## Menghitung banyaknya berbeda dari menjumlahkan nilainya

| Tujuan | Yang ditambahkan | Hasil untuk `[3, 5, 2]` |
|---|---|---:|
| Menjumlahkan nilai | nilainya | 10 |
| Menghitung banyaknya | selalu 1 | 3 |

Kalau hanya sebagian data yang ikut, taruh `if` di dalam perulangan:

```js
let banyakGenap = 0;

for (const angka of [4, 7, 10]) {
  if (angka % 2 === 0) banyakGenap += 1;
}

console.log(banyakGenap);
```

Hasilnya:

```text
2
```

## `for` dengan indeks: dipakai saat posisinya penting

```js
const ruang = ["kamar", "dapur", "teras"];

for (let i = 0; i < ruang.length; i += 1) {
  console.log(`${i}: ${ruang[i]}`);
}
```

Hasilnya:

```text
0: kamar
1: dapur
2: teras
```

| Bagian | Arti |
|---|---|
| `let i = 0` | mulai dari posisi 0 |
| `i < ruang.length` | lanjut selama posisinya masih ada |
| `i += 1` | pindah ke posisi berikutnya |

Array berisi 3 nilai punya indeks 0, 1, dan 2. **Indeks 3 tidak ada**, sehingga
`ruang[3]` bernilai `undefined`. Angka yang ditambah `undefined` menjadi `NaN`.

## Berhenti lebih awal

| Perintah | Yang dihentikan |
|---|---|
| `break` | perulangannya saja, kode di bawahnya tetap jalan |
| `return` | seluruh fungsi, sekaligus menyerahkan hasil |

```js
function adaNegatif(daftar) {
  for (const angka of daftar) {
    if (angka < 0) return true;
  }
  return false;
}

console.log(adaNegatif([5, -1, 8]));
console.log(adaNegatif([5, 8]));
```

Hasilnya:

```text
true
false
```

`return false` ditaruh **setelah** perulangan. Program baru boleh menjawab "tidak ada"
setelah semua nilai diperiksa.

## Kesalahan yang sering terjadi

| Gejala | Penyebab | Cara memeriksa |
|---|---|---|
| Hasilnya `NaN` | Membaca indeks yang tidak ada | Tampilkan indeks dan nilainya di setiap putaran |
| Hasil hanya dari data terakhir | Akumulator dibuat di dalam perulangan | Pindahkan ke atas perulangan |
| Hanya data pertama yang diperiksa | `return` untuk hasil akhir berada di dalam perulangan | Cek posisi kurung kurawal |
| Program tidak berhenti | Indeks tidak pernah bertambah | Tekan `Ctrl + C`, periksa bagian ketiga `for` |

## Coba utak-atik

Buat berkas `progress/workspace/praktik/coba.mjs` untuk bereksperimen. Pakai contoh pertama, yang mencetak `ambil` dan `total`.
Salin kodenya ke berkas itu, lalu jalankan dengan
`node progress/workspace/praktik/coba.mjs`.

Ubah **satu hal** setiap kali. Tulis tebakanmu, jalankan, lalu kembalikan kodenya
seperti semula sebelum percobaan berikutnya.

| Percobaan | Tebak dulu |
|---|---|
| 1. Ganti `total += angka` menjadi `total = angka` | Berapa hasil akhirnya? |
| 2. Kosongkan daftarnya menjadi `[]` | Berapa baris yang tercetak? |
| 3. Pindahkan `let total = 0;` ke baris pertama di dalam perulangan | Kenapa program berhenti di akhir? |

<details>
<summary>Hasil percobaan</summary>

1. 2, yaitu data terakhir. Nilai lama ditimpa, bukan ditambah.
2. Satu baris, `akhir 0`. Isi perulangan tidak pernah dijalankan.
3. Totalnya kembali ke 0 di setiap putaran. Setelah itu muncul `ReferenceError`, karena `total` hanya ada di dalam perulangan.

</details>

Terakhir, buat satu percobaanmu sendiri. Tulis apa yang kamu ubah dan apa yang kamu
pelajari darinya.

## Cek paham

Array berisi 5 nilai. Berapa indeks terakhirnya, dan berapa putaran `for...of` yang
berjalan?

<details>
<summary>Jawaban</summary>

Indeks terakhirnya 4, karena hitungan dimulai dari 0. Perulangannya tetap berjalan
5 putaran.

</details>

## Hasil nyata: pemantau suhu, bagian 6

Buat berkas baru `progress/workspace/pemantau-suhu/ringkasan.mjs`. Simpan data
`[29, 31, 33, 28]` di dalamnya, lalu tampilkan:

```text
Jumlah data: 4
Rata-rata: 30.25
Di atas 30: 2
Tertinggi: 33
```

Rata-rata adalah total dibagi jumlah data. Untuk nilai tertinggi, mulai dari data
pertama, lalu ganti setiap kali menemukan yang lebih besar.

**Selesai kalau** hasilnya sama, dan tetap benar setelah datanya kamu ganti dengan
`[25]`. Hitung dulu jawabannya di kertas.

## Sebelum mengerjakan latihan

Isi array pada latihan selalu bilangan bulat 0 atau lebih. Array boleh kosong.
Kata **threshold** berarti ambang atau batas.

Lanjut ke [contoh kode](02-contoh/contoh.mjs). Penjelasan lebih dalam ada di
[materi lengkap](../../../../lessons/03-javascript/bab-04-perulangan/materi.md).
