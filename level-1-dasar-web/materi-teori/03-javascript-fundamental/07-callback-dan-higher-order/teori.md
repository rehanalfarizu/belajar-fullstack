# Callback dan Higher-Order Function: Fungsi sebagai Nilai

> Waktu baca: 25 menit. Prasyarat: [kondisi dan fungsi](../02-kondisi-dan-fungsi/teori.md)
> dan [array dan method array](../04-array-dan-method-array/teori.md).

## Kenapa ini penting

Di topik array kamu sudah menulis `produk.filter((p) => p.stok > 0)`. Yang kamu kirim ke
`filter` adalah sebuah **fungsi**. Topik ini menjelaskan kenapa itu bisa, dan kenapa ini
penting: hampir semua kode JavaScript modern dibangun di atas ide "fungsi bisa dikirim ke
fungsi lain".

- Tombol di browser: "kalau diklik, jalankan **fungsi ini**".
- Express: "kalau ada request ke `/produk`, jalankan **fungsi ini**".
- React: `useEffect(() => { ... })`, `onClick={() => ...}`.
- Async: "kalau data sudah datang, jalankan **fungsi ini**".

## Fungsi adalah nilai

Di JavaScript, fungsi diperlakukan sama seperti angka atau teks: bisa disimpan di variabel,
dikirim sebagai argumen, dan dikembalikan dari fungsi lain.

```javascript
function sapa(nama) {
  return `Halo, ${nama}`;
}

const fungsiLain = sapa;          // disimpan di variabel (tanpa tanda kurung!)
console.log(fungsiLain("Rina"));  // "Halo, Rina"
console.log(typeof sapa);         // "function"
```

Perhatikan bedanya:

- `sapa` → fungsinya sendiri (belum dijalankan).
- `sapa("Rina")` → **hasil** menjalankan fungsinya.

Kesalahan umum di React adalah menulis `onClick={hapus(id)}`: fungsinya langsung dijalankan
saat halaman tampil, bukan saat diklik. Yang benar `onClick={() => hapus(id)}`.

## Callback dan higher-order function

- **Callback**: fungsi yang dikirim ke fungsi lain, untuk dipanggil nanti.
- **Higher-order function**: fungsi yang menerima fungsi lain (atau mengembalikan fungsi).

```javascript
function hitungJika(daftar, syarat) {   // higher-order function
  let banyak = 0;
  for (const isi of daftar) {
    if (syarat(isi)) banyak++;          // callback dipanggil di sini
  }
  return banyak;
}

hitungJika([70, 45, 90, 60], (n) => n >= 60);           // 3
hitungJika(["kopi", "teh", "kopi"], (x) => x === "kopi"); // 2
```

`hitungJika` tidak tahu syaratnya apa. Ia hanya tahu cara menghitung. Syaratnya dikirim oleh
yang memanggil. Satu fungsi, banyak pemakaian.

Analogi: kamu menitip pesan ke satpam, "kalau kurir datang, **telepon saya**". Satpam
(higher-order function) tahu **kapan** harus bertindak. Isi tindakannya (callback) kamu yang
tentukan.

Inilah cara kerja `map`, `filter`, `find`, dan `reduce`: perulangannya sudah ditulis di
dalam method itu, dan kamu hanya mengirim bagian yang berbeda-beda.

## Bentuk-bentuk arrow function

```javascript
const kuadrat1 = function (n) { return n * n; }; // function expression
const kuadrat2 = (n) => { return n * n; };       // arrow, dengan blok
const kuadrat3 = (n) => n * n;                   // arrow, return otomatis
const kuadrat4 = n => n * n;                     // satu parameter, kurung boleh dihilangkan
```

Keempatnya sama. Aturan yang sering menjebak:

- **Dengan `{ }`**, harus menulis `return`.
- **Mengembalikan object** secara singkat harus dibungkus kurung:

```javascript
const buat = () => ({ ok: true }); // { ok: true }
const salah = () => { ok: true };  // undefined: { } dianggap blok, bukan object
```

## `forEach` vs `map`

```javascript
const hasil = [1, 2, 3].forEach((n) => n * 2);
console.log(hasil); // undefined
```

`forEach` hanya **menjalankan** callback untuk setiap isi, tanpa mengumpulkan hasil. Pakai
`forEach` (atau `for...of`) untuk melakukan sesuatu, misalnya mencetak atau mengirim data.
Pakai `map` kalau butuh array baru.

## Fungsi yang mengembalikan fungsi

```javascript
function buatDiskon(persen) {
  return (harga) => harga - (harga * persen) / 100;
}

const diskon10 = buatDiskon(10);
const diskon25 = buatDiskon(25);

diskon10(50000); // 45000
diskon25(50000); // 37500
```

`buatDiskon` adalah "pabrik" fungsi. Setiap fungsi yang dihasilkan **mengingat** nilai
`persen` saat ia dibuat.

## Closure: fungsi yang mengingat

Kemampuan mengingat variabel dari tempat ia dibuat disebut **closure**.

```javascript
function buatPenghitung() {
  let jumlah = 0;
  return () => {
    jumlah++;
    return jumlah;
  };
}

const hitungA = buatPenghitung();
const hitungB = buatPenghitung();

hitungA(); // 1
hitungA(); // 2
hitungA(); // 3
hitungB(); // 1  ← punya jumlah sendiri
```

`buatPenghitung` sudah selesai dijalankan, tapi `jumlah` tidak hilang, karena fungsi di
dalamnya masih memakainya. Setiap pemanggilan `buatPenghitung` membuat `jumlah` baru.

Closure dipakai di mana-mana: menyimpan data "pribadi" yang tidak bisa diubah dari luar,
membuat fungsi dengan pengaturan tertentu, dan di React, setiap fungsi di dalam komponen
mengingat nilai state saat ia dibuat.

## Callback yang dipanggil nanti

Callback tidak selalu dipanggil langsung. Kadang dipanggil **nanti**, saat sesuatu terjadi:

```javascript
console.log("sebelum");
setTimeout(() => console.log("setelah 0 ms"), 0);
console.log("sesudah setTimeout");

// sebelum
// sesudah setTimeout
// setelah 0 ms
```

Walau waktunya 0 ms, callback baru dijalankan **setelah** semua kode biasa selesai. Ini pintu
masuk ke topik berikutnya: kode asinkron.

## Kesalahan umum

- **Memanggil fungsi padahal seharusnya mengirimnya**: `onClick={hapus(id)}`,
  `setTimeout(sapa("Rina"), 1000)`.
- **Lupa `return`** di arrow function dengan `{ }`.
- **Mengembalikan object tanpa kurung**: `() => { ok: true }`.
- **Memakai `forEach` lalu mengharapkan hasilnya.**

## Ringkasan

- Fungsi adalah nilai: bisa disimpan, dikirim, dikembalikan. `f` ≠ `f()`.
- Callback = fungsi yang dikirim untuk dipanggil nanti. Higher-order function = fungsi yang
  menerima atau mengembalikan fungsi.
- Arrow function: dengan `{ }` butuh `return`; object dibungkus `({ })`.
- Closure = fungsi mengingat variabel dari tempat ia dibuat.
- Callback bisa dipanggil langsung (`map`) atau nanti (`setTimeout`, klik, data datang).

## Lanjut

- Praktikum: [callback dan higher-order](../../../materi-praktikum/03-latihan-javascript/soal/07-callback-higher-order.md).
  Bagian `myMap`, `myFilter`, `myReduce` di soal itu adalah ujian terbaik untuk topik ini:
  pola `hitungJika` di atas adalah petunjuknya.
- Topik berikutnya: [Async dan await](../08-async-dan-await/teori.md).
