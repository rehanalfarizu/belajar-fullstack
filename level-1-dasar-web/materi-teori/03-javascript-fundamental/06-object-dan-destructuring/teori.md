# Object dan Destructuring: Data Berlabel dan Cara Membongkarnya

> Waktu baca: 25 menit. Prasyarat: [CRUD pada daftar objek](../05-crud-daftar-objek/teori.md).

## Kenapa ini penting

Respons API, isi form, data user yang login, props di React: semuanya **object**. Di kode
modern, object hampir tidak pernah dibaca dengan `data.pelanggan.nama` berulang-ulang,
melainkan dibongkar dengan *destructuring*. Kalau kamu tidak kenal bentuk ini, kode React
pertama yang kamu baca terlihat seperti teka-teki:

```javascript
function KartuProduk({ nama, harga = 0, ...sisa }) { /* ... */ }
```

Topik ini juga membahas dua sumber bug paling umum di JavaScript: data yang ternyata
`null`, dan salinan object yang ternyata masih tersambung ke aslinya.

## Object: kumpulan pasangan kunci dan nilai

```javascript
const pesanan = {
  id: 17,
  pelanggan: { nama: "Rina", kota: "Jogja" }, // object di dalam object
  items: ["Kopi", "Roti"],                     // array di dalam object
  diskon: 0,
};
```

### Dua cara mengakses

```javascript
pesanan.pelanggan.nama; // "Rina"  titik: kalau nama kuncinya sudah pasti
pesanan["id"];          // 17      kurung siku: kalau nama kuncinya ada di variabel

const kunci = "diskon";
pesanan[kunci];         // 0
pesanan.kunci;          // undefined  ← mencari kunci bernama "kunci"
```

### Menambah, mengubah, menghapus

```javascript
const o = { a: 1 };
o.b = 2;     // tambah
o.b = 5;     // ubah
delete o.a;  // hapus
console.log(o); // { b: 5 }
```

### Kunci dari variabel

```javascript
const namaKolom = "email";
const isian = { [namaKolom]: "rina@contoh.id" };
// { email: "rina@contoh.id" }
```

Pola ini sering dipakai saat menangani banyak isian form dengan satu fungsi.

## Destructuring: membongkar object

Daripada:

```javascript
const id = pesanan.id;
const diskon = pesanan.diskon;
```

tulis:

```javascript
const { id, diskon } = pesanan;
```

Artinya: "ambil properti `id` dan `diskon` dari `pesanan`, simpan di variabel dengan nama
yang sama".

### Variasi yang sering muncul

```javascript
// ganti nama variabel (alias)
const { id: nomorPesanan } = pesanan;          // nomorPesanan = 17

// nilai bawaan kalau propertinya tidak ada
const { ongkir = 10000 } = pesanan;            // ongkir = 10000

// bersarang
const { pelanggan: { nama, kota } } = pesanan; // nama = "Rina", kota = "Jogja"
```

### Destructuring di parameter fungsi

```javascript
function ringkas({ id, pelanggan: { nama } }) {
  return `#${id} ${nama}`;
}

ringkas(pesanan); // "#17 Rina"
```

Ini bentuk yang dipakai di **setiap** komponen React untuk membaca props. Fungsi langsung
menyebut data apa saja yang dibutuhkannya.

### Destructuring array

Untuk array, yang dipakai adalah **posisi**, bukan nama:

```javascript
const [pertama, , ketiga = "kosong"] = ["Kopi", "Roti"];
// pertama = "Kopi", isi kedua dilewati, ketiga = "kosong" (nilai bawaan)

const [kepala, ...sisa] = [1, 2, 3, 4];
// kepala = 1, sisa = [2, 3, 4]
```

`useState` di React mengembalikan array dua isi, dan selalu dibongkar seperti ini:
`const [jumlah, setJumlah] = useState(0);`.

## Spread: menyalin dan menggabungkan

```javascript
const dasar = { a: 1, b: 2 };
const tambahan = { b: 3, c: 4 };
const gabung = { ...dasar, ...tambahan };
// { a: 1, b: 3, c: 4 }  ← yang ditulis belakangan menang
```

### Jebakan: salinan dangkal

Spread hanya menyalin **lapis pertama**. Object di dalamnya tetap rujukan ke object yang sama.

```javascript
const asli = { id: 1, alamat: { kota: "Jogja" } };
const salinan = { ...asli };

salinan.id = 99;              // aman: lapis pertama
salinan.alamat.kota = "Solo"; // ikut mengubah asli!

console.log(asli.id);          // 1
console.log(asli.alamat.kota); // "Solo"
```

Bayangkan menyalin daftar alamat teman: kamu menyalin **alamat rumahnya**, bukan rumahnya.
Kalau kamu mengecat rumah lewat salinan alamat itu, rumah aslinya yang tercat.

Untuk menyalin sampai ke dalam (*deep copy*), pakai `structuredClone(asli)`, atau spread di
setiap lapis yang diubah: `{ ...asli, alamat: { ...asli.alamat, kota: "Solo" } }`.

## Data yang mungkin tidak ada: `?.` dan `??`

```javascript
const user = { profil: null };

user.profil.alamat;           // ❌ TypeError: Cannot read properties of null
user.profil?.alamat?.kota;    // ✅ undefined, tanpa error
```

`?.` (*optional chaining*) berhenti dan menghasilkan `undefined` kalau yang di kiri `null` atau
`undefined`. Sangat berguna untuk data dari API yang belum tentu lengkap.

`??` (*nullish coalescing*) memberi nilai pengganti **hanya** untuk `null` dan `undefined`:

```javascript
const kota = user.profil?.kota ?? "Kota belum diisi";
```

### `??` atau `||`?

| Ekspresi | Hasil | Kenapa |
|---|---|---|
| `0 \|\| 5` | `5` | `\|\|` mengganti semua nilai falsy, termasuk 0 |
| `0 ?? 5` | `0` | `??` hanya mengganti `null` dan `undefined` |
| `"" \|\| "kosong"` | `"kosong"` | |
| `"" ?? "kosong"` | `""` | |

Kalau 0 atau teks kosong adalah nilai yang sah (diskon 0%, catatan kosong), pakai `??`.

## Mengubah object menjadi array

```javascript
const nilai = { andi: 85, budi: 70 };

Object.keys(nilai);    // ["andi", "budi"]
Object.values(nilai);  // [85, 70]
Object.entries(nilai); // [["andi", 85], ["budi", 70]]

for (const [nama, n] of Object.entries(nilai)) {
  console.log(`${nama}: ${n}`);
}
```

Setelah menjadi array, semua method dari topik 04 bisa dipakai.

### Object sebagai penghitung

```javascript
const hitung = {};
for (const huruf of "kopi") {
  hitung[huruf] = (hitung[huruf] ?? 0) + 1;
}
// { k: 1, o: 1, p: 1, i: 1 }
```

Pola ini (kunci dari data, nilai sebagai penghitung) dipakai untuk menghitung frekuensi,
mengelompokkan, dan menghapus duplikat. Lihat soal logika 09 dan 10.

## Membandingkan object

```javascript
const a = { x: 1 };
const b = { x: 1 };
console.log(a === b); // false
console.log(a === a); // true
```

`===` pada object membandingkan **alamat**, bukan isi. Dua object dengan isi sama tetap
berbeda.

## Kesalahan umum

- **`obj.variabel`** padahal maksudnya `obj[variabel]`.
- **Spread lalu mengubah object di dalamnya**, sehingga data asli ikut berubah.
- **`||` untuk nilai bawaan** padahal 0 atau `""` adalah nilai sah.
- **Membaca properti dari data API tanpa `?.`** saat datanya belum tentu ada.
- **Membandingkan dua object dengan `===`** dan berharap isinya dibandingkan.

## Ringkasan

- Titik untuk kunci yang pasti, kurung siku untuk kunci dari variabel.
- Destructuring object berdasarkan nama, array berdasarkan posisi. Bisa alias, nilai bawaan,
  bersarang, dan langsung di parameter.
- Spread `{ ...a, ...b }` menyalin dan menggabungkan, tapi hanya lapis pertama.
- `?.` untuk data yang mungkin `null`; `??` untuk nilai bawaan yang tidak menelan 0 dan `""`.
- `Object.entries` mengubah object menjadi array pasangan.

## Lanjut

- Praktikum: [object destructuring](../../../materi-praktikum/03-latihan-javascript/soal/06-object-destructuring.md).
- Latihan logika: [soal 09 frekuensi kata](../../../../modul-logika-problem-solving/soal/09-frekuensi-kata.md)
  dan [soal 10 kelompokkan](../../../../modul-logika-problem-solving/soal/10-kelompokkan.md).
- Topik berikutnya: [Callback dan higher-order function](../07-callback-dan-higher-order/teori.md).
