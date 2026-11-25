# Kondisi dan Fungsi: Mengambil Keputusan dan Memberi Nama pada Langkah

> Waktu baca: 25 menit. Prasyarat: [variabel, tipe data, dan operator](../01-variabel-tipe-data-dan-operator/teori.md).

## Kenapa ini penting

Program yang selalu melakukan hal yang sama untuk semua input tidak terlalu berguna. Harga
tiket berbeda untuk anak dan dewasa, ongkir gratis di atas belanja tertentu, tombol login
hanya aktif kalau email sudah diisi. Semua itu **kondisi**.

**Fungsi** membuat langkah-langkah itu bisa dipakai ulang dan diuji. Hampir semua soal
latihan, dan hampir semua live coding saat interview, meminta kamu menulis fungsi yang
menerima input dan mengembalikan hasil.

## Perbandingan dan logika

| Operator | Arti | Contoh (n = 7) |
|---|---|---|
| `===` | Sama nilai dan tipe | `n === 7` → `true` |
| `!==` | Tidak sama | `n !== 7` → `false` |
| `>` `<` `>=` `<=` | Lebih besar/kecil | `n >= 7` → `true` |
| `&&` | Dan: keduanya harus benar | `n > 5 && n < 10` → `true` |
| `\|\|` | Atau: salah satu benar cukup | `n > 5 \|\| n > 100` → `true` |
| `!` | Bukan | `!(n > 5)` → `false` |

Selalu pakai `===` dan `!==`. Versi dua tanda (`==`, `!=`) mengubah tipe diam-diam, dan
`5 == "5"` menjadi `true`.

## `if`, `else if`, `else`

```javascript
const nilai = 72;

if (nilai >= 80) {
  console.log("A");
} else if (nilai >= 70) {
  console.log("B");
} else if (nilai >= 60) {
  console.log("C");
} else {
  console.log("D");
}
// B
```

JavaScript memeriksa dari atas. Begitu satu syarat benar, blok itu dijalankan dan **sisanya
dilewati**. Karena itu syarat paling ketat ditulis paling atas (lihat soal FizzBuzz nanti).

### Nilai yang dianggap salah (falsy)

`if` tidak hanya menerima `true`/`false`. Nilai lain diubah dulu. Yang dianggap **salah**
hanya enam: `false`, `0`, `""` (teks kosong), `null`, `undefined`, `NaN`. Selain itu
dianggap **benar**, termasuk `"0"`, `" "` (spasi), dan `[]` (array kosong).

```javascript
const namaInput = "";
if (!namaInput) {
  console.log("Nama wajib diisi");
}
```

Hati-hati: `if (!jumlah)` juga menolak `jumlah = 0`, padahal 0 mungkin nilai yang sah.
Kalau 0 boleh, tulis syaratnya jelas: `if (jumlah === undefined)`.

### Operator ternary: `if` satu baris

```javascript
const status = nilai >= 60 ? "lulus" : "tidak lulus";
```

Baca: "kalau `nilai >= 60`, isinya `"lulus"`, kalau tidak, `"tidak lulus"`". Pakai hanya
untuk memilih **satu nilai** dari dua kemungkinan. Kalau mulai bersarang, kembali ke `if`.

### `switch`: banyak pilihan untuk satu nilai

```javascript
function namaOperasi(simbol) {
  switch (simbol) {
    case "+":
      return "tambah";
    case "-":
      return "kurang";
    default:
      return "tidak dikenal";
  }
}
```

`switch` membandingkan dengan `===`. Kalau tidak memakai `return`, setiap `case` **wajib**
diakhiri `break`. Tanpa `break`, eksekusi "jatuh" ke `case` berikutnya:

```javascript
const level = "gold";
let diskon = 0;

switch (level) {
  case "gold":
    diskon += 10; // lupa break
  case "silver":
    diskon += 5;
    break;
  default:
    diskon = 0;
}

console.log(diskon); // 15, bukan 10
```

## Fungsi

```javascript
function hitungPajak(subtotal) {   // subtotal = parameter (input)
  const TARIF_PAJAK = 0.11;
  return subtotal * TARIF_PAJAK;   // return = output
}

const pajak = hitungPajak(100000); // 100000 = argumen (nilai yang dikirim)
console.log(pajak);                // 11000
```

- **Parameter**: nama untuk input, ditulis saat membuat fungsi.
- **Argumen**: nilai sebenarnya, dikirim saat memanggil fungsi.
- **`return`**: mengirim hasil keluar **dan menghentikan fungsi**. Baris di bawah `return`
  tidak dijalankan.

Fungsi tanpa `return` mengembalikan `undefined`. Ini sebabnya `console.log` di dalam fungsi
berbeda dengan `return` (lihat [membaca kode](../../../../level-0-dasar-engineering/materi-teori/00-cara-berpikir-programmer/02-membaca-kode/teori.md)).

### Nilai bawaan parameter

```javascript
function sapa(nama = "Tamu") {
  return `Halo, ${nama}!`;
}

console.log(sapa());       // Halo, Tamu!
console.log(sapa("Rina")); // Halo, Rina!
```

### Pola "keluar lebih awal" (guard clause)

Daripada `if` bersarang dalam-dalam, tolak kasus yang tidak valid di awal:

```javascript
function hargaTiket(umur, hari) {
  if (umur < 0) return null;       // input tidak valid
  if (umur < 3) return 0;          // balita gratis

  const akhirPekan = hari === "Sabtu" || hari === "Minggu";
  const hargaDasar = akhirPekan ? 50000 : 35000;

  if (umur >= 60) return hargaDasar / 2; // lansia setengah harga
  return hargaDasar;
}

console.log(hargaTiket(20, "Senin"));  // 35000
console.log(hargaTiket(65, "Minggu")); // 25000
console.log(hargaTiket(2, "Sabtu"));   // 0
```

Setiap kasus khusus selesai di satu baris. Sisa fungsi hanya memikirkan kasus normal.

### Arrow function

Cara menulis fungsi yang lebih pendek, sering dipakai di React:

```javascript
const hitungPajak = (subtotal) => subtotal * 0.11;
```

Untuk sekarang, cukup tahu bentuk ini ada. Dibahas lebih dalam di topik
[callback dan higher-order function](../07-callback-dan-higher-order/teori.md).

### Fungsi yang baik

1. **Satu tugas**, dan namanya kata kerja yang menjelaskan tugas itu.
2. **Mengembalikan hasil** (`return`), bukan hanya menampilkannya.
3. **Tidak bergantung pada variabel di luarnya** kalau bisa. Semua yang dibutuhkan masuk
   lewat parameter. Fungsi seperti ini mudah diuji: input sama, output pasti sama.

## Kesalahan umum

- **`=` di dalam `if`**: `if (nilai = 60)` mengisi `nilai` dengan 60, bukan membandingkan.
- **Urutan `else if` salah**: syarat longgar di atas menelan semua kasus.
- **Lupa `break`** di `switch`.
- **`if (!jumlah)`** yang ikut menolak angka 0.
- **`console.log` sebagai pengganti `return`.**

## Ringkasan

- Pakai `===`/`!==`. `&&` dan, `||` atau, `!` bukan.
- `if` dibaca dari atas; syarat paling ketat di atas.
- Falsy hanya enam: `false`, `0`, `""`, `null`, `undefined`, `NaN`.
- Ternary untuk memilih satu dari dua nilai; `switch` untuk banyak pilihan (jangan lupa `break`).
- Fungsi: parameter masuk, `return` keluar. Tolak kasus tidak valid di awal.

## Lanjut

- Praktikum: [kalkulator sederhana](../../../materi-praktikum/03-latihan-javascript/soal/01-kalkulator-sederhana.md)
  dan [cek bilangan](../../../materi-praktikum/03-latihan-javascript/soal/02-cek-bilangan.md).
- Latihan logika: [soal 01 nilai huruf](../../../../modul-logika-problem-solving/soal/01-nilai-huruf.md)
  dan [soal 03 tahun kabisat](../../../../modul-logika-problem-solving/soal/03-tahun-kabisat.md).
- Topik berikutnya: [Perulangan](../03-perulangan/teori.md).
