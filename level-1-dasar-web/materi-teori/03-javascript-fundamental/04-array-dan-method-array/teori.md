# Array dan Method Array: Mengolah Daftar Data

> Waktu baca: 30 menit. Topik terpanjang di Fase 2, dan yang paling sering dipakai di
> React, Node, dan interview. Ketik setiap contoh.
>
> Prasyarat: [perulangan](../03-perulangan/teori.md).

## Kenapa ini penting

Data aplikasi hampir selalu berupa **daftar**: daftar produk, pesanan, mahasiswa, transaksi.
Pertanyaan yang diajukan ke daftar itu juga selalu mirip: "mana yang stoknya habis?",
"berapa totalnya?", "urutkan dari yang termurah", "ambil namanya saja".

JavaScript punya *method* (fungsi bawaan) untuk setiap pertanyaan itu. Kode yang memakainya
lebih pendek dan lebih jelas maksudnya daripada `for` manual. Di React, kamu menampilkan
daftar dengan `map`. Di Node, kamu menyaring data dengan `filter`. Jadi topik ini dipakai
setiap hari.

## Dasar array

```javascript
const produk = [
  { nama: "Kopi Susu", harga: 18000, stok: 12 },
  { nama: "Americano", harga: 15000, stok: 0 },
  { nama: "Teh Tarik", harga: 12000, stok: 5 },
  { nama: "Matcha", harga: 22000, stok: 3 },
];

console.log(produk.length);                    // 4
console.log(produk[0].nama);                   // "Kopi Susu"  (index mulai dari 0)
console.log(produk[produk.length - 1].nama);   // "Matcha"     (isi terakhir)
console.log(produk[4]);                        // undefined    (tidak ada)
```

Ini bentuk "daftar berisi data berlabel" yang sama dengan JSON dari API.

## Mengubah atau tidak mengubah?

Ini pembeda terpenting di topik ini.

| Method | Mengubah array asli? | Mengembalikan |
|---|---|---|
| `push`, `pop`, `shift`, `unshift`, `splice`, `sort` | **Ya** | Bermacam-macam |
| `map`, `filter`, `find`, `some`, `every`, `reduce`, `slice` | **Tidak** | Nilai atau array **baru** |

```javascript
const a = [1, 2, 3];
const hasilPush = a.push(4);
console.log(a);         // [1, 2, 3, 4]  ← a berubah
console.log(hasilPush); // 4             ← push mengembalikan panjang baru, bukan array
```

Kenapa ini penting? Di React, state **tidak boleh diubah langsung**. Kamu harus membuat array
baru. Karena itu `map` dan `filter` jauh lebih sering dipakai daripada `push` dan `splice`
di kode modern.

## Lima pertanyaan, lima method

Semua method di bawah menerima sebuah **fungsi** (biasanya arrow function) yang dijalankan
untuk setiap isi. Fungsi itu menerima satu isi array, di sini dinamai `p`.

### 1. "Ubah setiap isi jadi bentuk lain" → `map`

```javascript
const namaProduk = produk.map((p) => p.nama);
// ["Kopi Susu", "Americano", "Teh Tarik", "Matcha"]
```

Selalu menghasilkan array dengan **panjang yang sama**. Satu masuk, satu keluar.

### 2. "Ambil yang memenuhi syarat" → `filter`

```javascript
const masihAda = produk.filter((p) => p.stok > 0);
// 3 produk (Americano tidak ikut)
```

Fungsinya mengembalikan `true` (simpan) atau `false` (buang). Hasilnya bisa lebih pendek,
bahkan kosong.

### 3. "Cari satu" → `find` dan `findIndex`

```javascript
produk.find((p) => p.harga < 13000);      // { nama: "Teh Tarik", ... }
produk.find((p) => p.harga > 50000);      // undefined  (tidak ketemu)
produk.findIndex((p) => p.nama === "Matcha"); // 3
```

`find` berhenti di isi **pertama** yang cocok. Kalau tidak ada, hasilnya `undefined`, jadi
selalu cek sebelum memakai hasilnya (`hasil.nama` dari `undefined` = error).

### 4. "Ada yang...?" dan "Semuanya...?" → `some` dan `every`

```javascript
produk.some((p) => p.stok === 0);       // true   minimal satu habis
produk.every((p) => p.harga >= 12000);  // true   semua minimal 12.000
```

### 5. "Gabungkan jadi satu nilai" → `reduce`

```javascript
const totalStok = produk.reduce((total, p) => total + p.stok, 0);
console.log(totalStok); // 20
```

`reduce` paling sering membingungkan. Baca seperti akumulator di topik perulangan:

- `0` di akhir = nilai awal `total`.
- Untuk setiap `p`, nilai `total` yang baru = `total + p.stok`.

| Putaran | `p.nama` | `total` sebelum | `total` sesudah |
|---|---|---|---|
| 1 | Kopi Susu | 0 | 12 |
| 2 | Americano | 12 | 12 |
| 3 | Teh Tarik | 12 | 17 |
| 4 | Matcha | 17 | 20 |

**Selalu tulis nilai awalnya.** Tanpa nilai awal, `reduce` pada array kosong langsung error
(`TypeError: Reduce of empty array with no initial value`).

## Mengurutkan dengan `sort`

```javascript
console.log([10, 9, 100, 1].sort()); // [1, 10, 100, 9]  ← salah!
```

Tanpa aturan, `sort` mengurutkan sebagai **teks**: "10" sebelum "9" karena "1" sebelum "9".
Untuk angka, berikan fungsi pembanding:

```javascript
[10, 9, 100, 1].sort((a, b) => a - b); // [1, 9, 10, 100]  kecil ke besar
[10, 9, 100, 1].sort((a, b) => b - a); // [100, 10, 9, 1]  besar ke kecil
```

`sort` **mengubah** array aslinya. Untuk menjaga data asli, salin dulu dengan spread `[...]`:

```javascript
const termurah = [...produk].sort((a, b) => a.harga - b.harga);
```

## Menyambung method (chaining)

Karena `filter` dan `map` menghasilkan array baru, hasilnya bisa langsung diolah lagi:

```javascript
const label = produk
  .filter((p) => p.stok > 0)
  .map((p) => `${p.nama}: Rp${p.harga}`);
// ["Kopi Susu: Rp18000", "Teh Tarik: Rp12000", "Matcha: Rp22000"]
```

Baca dari atas ke bawah seperti kalimat: "dari produk, ambil yang stoknya ada, lalu ubah
menjadi label". Tulis satu method per baris supaya mudah dibaca.

## Method kecil yang sering berguna

```javascript
[3, 5, 7].includes(5);  // true
[3, 5, 7].indexOf(7);   // 2
[3, 5, 7].indexOf(9);   // -1  (tidak ada)
```

## `for` atau method?

Method array lebih ringkas dan maksudnya terbaca dari namanya. Tapi pahami juga versi
`for`-nya: setiap method di atas sebenarnya hanyalah perulangan dengan pola tertentu
(`filter` = "kumpulkan yang cocok", `reduce` = "akumulator"). Di interview, kadang kamu
diminta menulis ulang `map` atau `filter` sendiri untuk membuktikan pemahaman ini.

## Kesalahan umum

- **Lupa `return` di `map` dengan kurung kurawal.** `(n) => { n * 2; }` mengembalikan
  `undefined`. Pilih salah satu: `(n) => n * 2` atau `(n) => { return n * 2; }`.
- **Menganggap `find` selalu ketemu.**
- **`sort()` tanpa pembanding** untuk angka.
- **`sort` langsung di data asli**, lalu bingung kenapa urutan di tempat lain ikut berubah.
- **`reduce` tanpa nilai awal.**
- **Memakai `map` hanya untuk perulangan** tanpa memakai hasilnya. Pakai `for...of` atau
  `forEach` kalau tidak butuh array baru.

## Ringkasan

| Pertanyaan | Method | Hasil |
|---|---|---|
| Ubah setiap isi | `map` | Array baru, panjang sama |
| Ambil yang cocok | `filter` | Array baru, bisa lebih pendek |
| Cari satu | `find` / `findIndex` | Satu isi / index, atau `undefined` / −1 |
| Ada yang? Semua? | `some` / `every` | `true` / `false` |
| Gabung jadi satu nilai | `reduce` | Satu nilai |
| Urutkan | `[...arr].sort((a, b) => a - b)` | Array terurut |

## Lanjut

- Praktikum: [array manipulation](../../../materi-praktikum/03-latihan-javascript/soal/04-array-manipulation.md).
- Latihan logika: [soal 07 terbesar kedua](../../../../modul-logika-problem-solving/soal/07-terbesar-kedua.md)
  dan [soal 11 hapus duplikat](../../../../modul-logika-problem-solving/soal/11-hapus-duplikat.md).
- Topik berikutnya: [CRUD pada daftar objek](../05-crud-daftar-objek/teori.md).
