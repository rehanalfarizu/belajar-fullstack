# Variabel, Tipe Data, dan Operator

> Waktu baca: 25 menit. Jalankan setiap contoh dengan `node nama-file.js`, tapi **tebak
> dulu** output-nya sebelum menekan Enter.
>
> Prasyarat: [hal wajib dalam programming](../../../../level-0-dasar-engineering/materi-teori/00-cara-berpikir-programmer/04-hal-wajib-programming/teori.md).

## Kenapa ini penting

Semua program, sesederhana kalkulator atau serumit aplikasi bank, dimulai dari menyimpan
nilai lalu mengolahnya. Bug pertama yang hampir pasti kamu temui di JavaScript juga datang
dari sini: angka yang ternyata teks, hasil `NaN`, atau `0.1 + 0.2` yang tidak sama dengan
`0.3`. Kalau kamu paham penyebabnya sekarang, bug itu cepat ketemu nanti.

## Variabel: kotak berlabel

```javascript
const HARGA_KOPI = 15000; // tidak akan diganti
let jumlah = 2;           // akan berubah
jumlah = 3;

const total = HARGA_KOPI * jumlah;
console.log(total); // 45000
```

| Kata kunci | Bisa diisi ulang? | Kapan dipakai |
|---|---|---|
| `const` | Tidak | **Pilihan pertama.** Hampir semua variabel |
| `let` | Ya | Penghitung, total yang terus ditambah, nilai yang memang berubah |
| `var` | Ya | Jangan dipakai. Cara lama dengan aturan cakupan yang membingungkan |

Kenapa `const` dulu? Saat membaca kode, pembaca langsung tahu nilai itu tidak berubah di
bawah. Satu hal yang tidak perlu diingat.

Aturan penamaan:

- Pakai *camelCase*: `hargaSetelahDiskon`, bukan `harga_setelah_diskon` atau `hsd`.
- Konstanta yang benar-benar tetap (tarif, batas) boleh huruf besar: `TARIF_PAJAK`.
- Nama menjelaskan **isi**, bukan tipenya: `daftarNilai`, bukan `array1`.

## Tipe data

```javascript
console.log(typeof 15000);     // "number"
console.log(typeof "Kopi");    // "string"
console.log(typeof true);      // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof null);      // "object"  ← kesalahan lama JavaScript, hafalkan saja
console.log(typeof [1, 2]);    // "object"
```

| Tipe | Isi | Catatan |
|---|---|---|
| `number` | Angka bulat dan pecahan | Tidak ada tipe terpisah untuk bilangan bulat |
| `string` | Teks | Ditulis dengan `"..."`, `'...'`, atau `` `...` `` |
| `boolean` | `true` / `false` | Hasil perbandingan |
| `undefined` | "Belum diisi" | Variabel yang dibuat tanpa nilai |
| `null` | "Sengaja kosong" | Diisi oleh programmer untuk menandai tidak ada nilai |
| `object` | Object, array | Dibahas di topik 04 dan 06 |

### Template literal: menyusun teks

```javascript
const nama = "Rina";
const total = 42000;
console.log(`Halo ${nama}, total belanjamu Rp${total}`);
// Halo Rina, total belanjamu Rp42000
```

Pakai backtick (`` ` ``) dan `${...}`. Jauh lebih mudah dibaca daripada
`"Halo " + nama + ", total belanjamu Rp" + total`.

## Data dari pengguna selalu berupa teks

`prompt()` di browser, isian form, argumen di terminal, isi file: semuanya mengembalikan
**string**, walau isinya angka. Ini sumber bug nomor satu untuk pemula.

```javascript
const input = "12.5";                // anggap ini dari prompt()
console.log(input + 2);              // "12.52"   digabung sebagai teks
console.log(parseFloat(input) + 2);  // 14.5
console.log(Number(input) + 2);      // 14.5
```

`Number` dan `parseFloat` sama-sama mengubah teks ke angka, tapi berbeda sikap:

| Input | `Number(...)` | `parseFloat(...)` |
|---|---|---|
| `"12abc"` | `NaN` (menolak) | `12` (ambil angka di depan) |
| `""` (kosong) | `0` | `NaN` |
| `" 7 "` | `7` | `7` |

Tidak ada yang selalu benar. Yang penting: **tahu** perilakunya, lalu **cek hasilnya**.

### NaN: "bukan angka" yang bertipe angka

`NaN` (*Not a Number*) muncul saat perhitungan tidak masuk akal, misalnya
`parseFloat("abc")` atau `undefined * 2`. Mengeceknya:

```javascript
const angka = parseFloat("abc");
console.log(Number.isNaN(angka)); // true
```

Jangan menulis `angka === NaN`. Hasilnya **selalu** `false`, karena `NaN` tidak sama dengan
apa pun, termasuk dirinya sendiri.

## Operator

### Aritmatika

```javascript
console.log(7 / 2);             // 3.5   (pembagian biasa, bukan bilangan bulat)
console.log(Math.floor(7 / 2)); // 3     (bulatkan ke bawah)
console.log(10 % 3);            // 1     (sisa bagi)
console.log(2 ** 3);            // 8     (pangkat)
```

`%` (modulus) lebih sering berguna daripada kelihatannya:

- `n % 2 === 0` → `n` genap.
- `n % 5 === 0` → `n` kelipatan 5.
- `menit % 60` → sisa menit setelah dijadikan jam.

### Menyingkat penugasan

```javascript
let x = 5;
x += 3; // sama dengan x = x + 3  → 8
x *= 2; // sama dengan x = x * 2  → 16

let i = 5;
console.log(i++); // 5  (tampilkan dulu, baru tambah)
console.log(i);   // 6
console.log(++i); // 7  (tambah dulu, baru tampilkan)
```

Perbedaan `i++` dan `++i` jarang penting dalam kode sehari-hari. Kalau ragu, tulis
`i += 1` di baris sendiri.

### `+` punya dua pekerjaan

```javascript
console.log(1 + 2 + "3");  // "33"   1 + 2 = 3, lalu 3 + "3" = "33"
console.log("1" + 2 + 3);  // "123"  "1" + 2 = "12", lalu "12" + 3 = "123"
console.log("10" * "2");   // 20     * hanya untuk angka, jadi teks diubah ke angka
console.log("abc" * 2);    // NaN
```

Dibaca dari kiri ke kanan. Begitu ada string, `+` berubah menjadi penggabungan teks.

### Jebakan pecahan

```javascript
console.log(0.1 + 0.2);         // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3); // false
```

Komputer menyimpan pecahan dalam bentuk biner yang tidak selalu tepat. Untuk **uang**,
simpan dalam satuan terkecil sebagai bilangan bulat (rupiah, bukan ribuan rupiah dengan
koma), lalu bulatkan hanya saat ditampilkan:

```javascript
console.log((1234.567).toFixed(2)); // "1234.57"  (hasilnya string, untuk ditampilkan)
```

## Kesalahan umum

- **Menjumlahkan input tanpa mengubahnya ke angka.** Hasilnya `"52"` alih-alih 7.
- **Mengecek `=== NaN`.** Pakai `Number.isNaN(...)`.
- **`let` di mana-mana.** Pakai `const` kecuali memang perlu diubah.
- **Nama variabel satu huruf** (`a`, `b`, `x`) di luar perulangan pendek.
- **Membandingkan pecahan dengan `===`** untuk uang atau hasil hitungan.

## Ringkasan

- `const` dulu, `let` kalau perlu berubah, `var` jangan.
- Tipe dasar: number, string, boolean, undefined, null. `typeof` untuk mengecek.
- Input dari pengguna selalu string. Ubah dengan `Number` atau `parseFloat`, lalu cek
  `Number.isNaN`.
- `%` untuk sisa bagi (genap, kelipatan). `+` dengan string = penggabungan teks.
- Uang dalam bilangan bulat; pecahan tidak selalu tepat.

## Lanjut

- Baca juga topik berikutnya, [kondisi dan fungsi](../02-kondisi-dan-fungsi/teori.md),
  karena soal kalkulator butuh `if` atau `switch`.
- Praktikum (setelah topik 02): [kalkulator sederhana](../../../materi-praktikum/03-latihan-javascript/soal/01-kalkulator-sederhana.md).
- Ringkasan sintaks: [referensi JavaScript](../README.md).
