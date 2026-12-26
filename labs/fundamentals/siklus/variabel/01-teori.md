# Teori — Nilai, tipe, dan mengubah teks menjadi angka

**Setelah membaca ini kamu bisa** menjelaskan kenapa `"12" + 3` menjadi `"123"`,
dan memeriksa apakah sebuah teks aman diubah menjadi angka.

## Masalahnya

Suhu dari terminal, formulir, atau sensor sering datang sebagai **teks**. Kalau
langsung dihitung, hasilnya bisa salah tanpa pesan galat.

## Gambaran

```text
"31" (teks) ──► periksa isinya ──► Number("31") ──► 31 (angka) ──► baru dihitung
                      │
                      └── bukan angka ──► tolak
```

| Tipe | Contoh | Kegunaan |
|---|---|---|
| `string` | `"31"` | Teks, walaupun isinya terlihat seperti angka |
| `number` | `31` | Angka untuk dihitung |
| `boolean` | `true` | Benar atau salah |
| `undefined` | `undefined` | Belum ada nilainya |
| `null` | `null` | Sengaja dikosongkan. Latihan ini memakainya sebagai tanda "tidak sah" |

`const` dipakai untuk nama yang tidak diisi ulang. `let` dipakai kalau isinya perlu
diganti.

## Contoh: arti `+` bergantung pada tipe

```js
const teks = "31";

console.log(teks + 1);
console.log(Number(teks) + 1);
console.log(typeof teks, typeof Number(teks));
```

Hasilnya:

```text
311
32
string number
```

| Baris | Yang bertemu `+` | Yang terjadi |
|---|---|---|
| 1 | teks dan angka | disambung menjadi `"311"` |
| 2 | angka dan angka | dijumlahkan menjadi `32` |

Karena itu, **ubah dulu, baru hitung**. Kalau dua teks disambung lebih dulu, mengubah
hasilnya menjadi angka sudah terlambat.

## `Number(...)` tidak cukup untuk memeriksa

```js
console.log(Number("abc"));
console.log(Number(""));
console.log(Number("2e3"));
console.log(typeof NaN);
```

Hasilnya:

```text
NaN
0
2000
number
```

- `NaN` berarti "bukan angka yang sah", tetapi tipenya tetap `number`.
- Teks kosong menjadi `0`. Sensor yang tidak mengirim apa-apa akan terbaca 0 derajat.
- `"2e3"` adalah penulisan ilmiah untuk 2000, padahal isinya bukan hanya digit.

Jadi, periksa bentuk teksnya **sebelum** diubah.

## Memeriksa bentuk teks

```js
const polaKode = /^[A-Z]+$/;

console.log(polaKode.test("ABC"));
console.log(polaKode.test("AB1"));
console.log(polaKode.test(""));
```

Hasilnya:

```text
true
false
false
```

Tulisan di antara dua garis miring disebut *regular expression*, yaitu pola teks.

| Bagian | Arti |
|---|---|
| `^` | mulai dari awal teks |
| `[A-Z]` | satu huruf dari A sampai Z |
| `+` | satu kali atau lebih |
| `$` | sampai akhir teks |

Untuk memeriksa digit, bagian yang perlu kamu ganti hanya `[A-Z]`. Digit adalah
angka 0 sampai 9.

`test` mengubah masukannya menjadi teks lebih dulu. Kalau angka `12` tanpa kutip
harus ditolak, periksa juga `typeof nilai === "string"`.

## Apa itu bilangan bulat aman?

JavaScript menyimpan bilangan bulat dengan tepat sampai 9007199254740991. Di atas
itu, dua angka berbeda bisa dianggap sama.

```js
console.log(9007199254740992 === 9007199254740993);
console.log(Number.isSafeInteger(500));
console.log(Number.isSafeInteger(9007199254740992));
```

Hasilnya:

```text
true
true
false
```

`Number.isSafeInteger(nilai)` menjawab apakah angkanya bulat dan masih tepat. Hasil
penjumlahan juga perlu diperiksa, karena dua angka aman bisa menghasilkan angka yang
tidak aman.

## Kesalahan yang sering terjadi

| Gejala | Penyebab | Cara memeriksa |
|---|---|---|
| `"12"` dan `"3"` menjadi `123` | Disambung sebelum diubah | Tampilkan `typeof` setiap nilai |
| Hasilnya `NaN` | Teks bukan angka | Uji polanya sebelum `Number` |
| Masukan kosong menjadi 0 | `Number("")` adalah 0 | Tolak teks kosong lebih dulu |
| `nilai === NaN` selalu `false` | `NaN` tidak sama dengan apa pun | Pakai `Number.isNaN(nilai)` |

## Coba utak-atik

Buat berkas `progress/workspace/praktik/coba.mjs` untuk bereksperimen. Pakai contoh pertama, yang dimulai dengan `const teks = "31"`.
Salin kodenya ke berkas itu, lalu jalankan dengan
`node progress/workspace/praktik/coba.mjs`.

Ubah **satu hal** setiap kali. Tulis tebakanmu, jalankan, lalu kembalikan kodenya
seperti semula sebelum percobaan berikutnya.

| Percobaan | Tebak dulu |
|---|---|
| 1. Hapus tanda kutip di `"31"` | Baris mana yang hasilnya berubah? |
| 2. Ganti `teks + 1` menjadi `teks - 1` | Apakah hasilnya `"31-1"`? |
| 3. Ganti `"31"` menjadi `"tiga"` | Baris mana yang menjadi `NaN`? |

<details>
<summary>Hasil percobaan</summary>

1. Baris pertama menjadi 32, sama dengan baris kedua. Tipenya `number number`.
2. Bukan, hasilnya 30. Tanda `-` hanya bisa berhitung, jadi teksnya diubah menjadi angka.
3. Hanya baris kedua. Baris pertama tetap menyambung teks menjadi `tiga1`.

</details>

Terakhir, buat satu percobaanmu sendiri. Tulis apa yang kamu ubah dan apa yang kamu
pelajari darinya.

## Cek paham

Apa hasil `"5" + 2` dan `"5" * 2`? Kenapa berbeda?

<details>
<summary>Jawaban</summary>

`"5" + 2` menjadi teks `"52"`, karena `+` juga bisa menyambung teks. `"5" * 2`
menjadi angka `10`, karena `*` hanya punya arti kali, sehingga JavaScript mengubah
teksnya menjadi angka.

</details>

## Hasil nyata: pemantau suhu, bagian 4

Tambahkan pemeriksaan tipe ke `pantau.mjs`. Batas suhu disimpan dalam `const`
bernilai 30.

| Argumen | Hasil yang harus muncul |
|---|---|
| `kamar 31` | `Tipe awal: string`, `Tipe akhir: number`, `Selisih dari batas: 1` |
| `kamar 28` | dua baris tipe yang sama, lalu `Selisih dari batas: -2` |
| `kamar abc` | dua baris tipe yang sama, lalu `Selisih dari batas: NaN` |

**Selesai kalau** ketiganya cocok dan kamu bisa menjelaskan kenapa `abc` tetap
bertipe akhir `number`. Penolakan suhu yang salah kamu buat di materi `kondisi`.

## Sebelum mengerjakan latihan

Teks angka yang sah hanya berisi digit 0 sampai 9. Spasi, tanda minus, titik, dan
huruf harus ditolak. Angka nol di depan, seperti `"007"`, tetap sah.

Lanjut ke [contoh kode](02-contoh/contoh.mjs). Penjelasan lebih dalam ada di
[materi lengkap](../../../../lessons/03-javascript/bab-02-variabel-dan-tipe-data/materi.md).
