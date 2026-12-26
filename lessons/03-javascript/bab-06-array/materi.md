# Bab 6. Array

**Tujuan.** Baca posisi nilai, pilih operasi array yang sesuai dengan
kebutuhan, dan uji daftar kosong. Catat apakah setiap operasi mengubah
array awal atau membuat hasil terpisah.

**Bukti belajar.** Prediksi hasil penyaringan dengan tiga elemen,
lalu buat kasus kosong dan jelaskan mengapa hasilnya masuk akal.

> Prasyarat: [Bab 5](../bab-05-fungsi/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

**Array** adalah daftar nilai berurutan dalam satu variabel: daftar buku, daftar harga, daftar peminjam.
Hampir semua data di aplikasi berbentuk daftar.

## 6.1 Dasar array

Kode: `contoh/01-dasar.js`

```js
const rak = ["Laskar Pelangi", "Bumi Manusia", "Negeri 5 Menara"];

console.log(rak[0]);          // indeks dimulai dari 0
console.log(rak[2]);
console.log(rak[5]);          // tidak ada
console.log(rak.length);

rak.push("Sapiens");          // tambah di akhir
console.log(rak);

const terakhir = rak.pop();   // ambil dan hapus yang terakhir
console.log(terakhir, rak.length);

console.log(rak.includes("Bumi Manusia"));
console.log(rak.indexOf("Negeri 5 Menara"));
```

### Hasilnya

```
Laskar Pelangi
Negeri 5 Menara
undefined
3
[ 'Laskar Pelangi', 'Bumi Manusia', 'Negeri 5 Menara', 'Sapiens' ]
Sapiens 3
true
2
```

| Kode | Arti |
|---|---|
| `["a", "b"]` | Membuat array |
| `rak[0]` | Isi pertama. **Indeks mulai dari 0**, jadi isi terakhir ada di `rak[rak.length - 1]`. |
| `rak[5]` | Indeks yang tidak ada: `undefined`, bukan error |
| `.length` | Jumlah isi |
| `.push(x)` / `.pop()` | Tambah di akhir / ambil dari akhir |
| `.includes(x)` | Ada atau tidak (`true`/`false`) |
| `.indexOf(x)` | Posisinya, atau `-1` kalau tidak ada |

Array dibuat dengan `const` tapi isinya tetap bisa diubah dengan `push`. `const` hanya mencegah variabel
diisi array **lain**.

## 6.2 `map`, `filter`, `find`

Kode: `contoh/02-map-filter.js`

```js
const harga = [85000, 120000, 45000, 99000];

// map: ubah SETIAP isi, hasilnya array baru dengan panjang sama
const setelahDiskon = harga.map((h) => h * 0.9);
console.log(setelahDiskon);

// filter: ambil yang memenuhi syarat
const murah = harga.filter((h) => h < 100000);
console.log(murah);

// find: ambil yang PERTAMA memenuhi syarat
console.log(harga.find((h) => h > 90000));

// array asli tidak berubah
console.log(harga);
```

### Hasilnya

```
[ 76500, 108000, 40500, 89100 ]
[ 85000, 45000, 99000 ]
120000
[ 85000, 120000, 45000, 99000 ]
```

Ketiganya menerima **fungsi** ([bab 5.5](../bab-05-fungsi/materi.md)) yang dijalankan untuk setiap isi.

**Dari mana `h` berasal?** Kamu tidak pernah mengisinya sendiri. `h` adalah parameter, dan `map` yang mengisinya
dengan isi array satu per satu. Namanya bebas: `h`, `harga`, atau `nilai` memberi hasil yang sama.

| Putaran | `h` diisi | `map`: `h * 0.9` | `filter`: `h < 100000` |
|---|---|---|---|
| 1 | 85000 | 76500 | `true`, disimpan |
| 2 | 120000 | 108000 | `false`, dilewati |
| 3 | 45000 | 40500 | `true`, disimpan |
| 4 | 99000 | 89100 | `true`, disimpan |

Perhatikan bedanya: hasil `map` adalah nilai yang **dihitung**, sedangkan hasil `filter` adalah isi **aslinya**.

| Method | Fungsi mengembalikan | Hasil method |
|---|---|---|
| `map` | nilai baru | array baru, panjang sama |
| `filter` | `true`/`false` | array baru berisi yang `true` |
| `find` | `true`/`false` | isi **pertama** yang `true`, atau `undefined` |

Array asli tidak berubah. Ini disengaja: data asli tetap aman, dan hasil disimpan di variabel baru.

## 6.3 `reduce`

Kode: `contoh/03-reduce.js`

```js
const harga = [85000, 120000, 45000];

// reduce: ringkas seluruh isi menjadi SATU nilai
const total = harga.reduce((jumlah, h) => jumlah + h, 0);
console.log(total);

// sama dengan pola akumulator di bab 4:
let total2 = 0;
for (const h of harga) {
  total2 = total2 + h;
}
console.log(total2);
```

### Hasilnya

```
250000
250000
```

`reduce((akumulator, isi) => ..., nilaiAwal)` adalah pola akumulator (bab 4) dalam satu baris. Telusuri:

| Putaran | `jumlah` | `h` | dikembalikan |
|---|---|---|---|
| 1 | 0 (nilai awal) | 85000 | 85000 |
| 2 | 85000 | 120000 | 205000 |
| 3 | 205000 | 45000 | 250000 |

Kalau `reduce` terasa sulit, tulis dulu dengan `for...of`, lalu ubah. Keduanya benar.

## 6.4 Mengurutkan

Kode: `contoh/04-urut.js`

```js
const angka = [10, 9, 100, 1];
console.log([...angka].sort());                  // jebakan!
console.log([...angka].sort((a, b) => a - b));   // naik
console.log([...angka].sort((a, b) => b - a));   // turun

const judul = ["bumi", "Ayat", "cinta"];
console.log([...judul].sort((a, b) => a.localeCompare(b)));
```

### Hasilnya

```
[ 1, 10, 100, 9 ]
[ 1, 9, 10, 100 ]
[ 100, 10, 9, 1 ]
[ 'Ayat', 'bumi', 'cinta' ]
```

- `sort()` tanpa fungsi mengurutkan sebagai **teks**: "100" sebelum "9" karena "1" sebelum "9". Untuk
  angka selalu beri fungsi pembanding `(a, b) => a - b`.
- `sort` **mengubah array aslinya**. `[...angka]` membuat salinan dulu (*spread*, dibahas lagi di bab 7).
- `localeCompare` untuk teks, tidak membedakan huruf besar-kecil secara kaku.

## Kesalahan umum

- Mengira indeks mulai dari 1.
- `sort()` tanpa pembanding untuk angka.
- Lupa `return` di fungsi `map`/`filter` yang memakai `{ }`: `harga.map((h) => { h * 2 })` menghasilkan
  array berisi `undefined`.
- Memakai `map` hanya untuk mengulang tanpa memakai hasilnya. Untuk itu pakai `for...of`.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

- File `.js` tanpa pasangan `.html` dijalankan dengan Node dari folder repo, misalnya `node lessons/03-javascript/bab-06-array/latihan/01-....js`. Di bagian bawah file ada **uji otomatis**: kerjakan sampai semua baris menampilkan `LULUS`. Jangan ubah bagian uji.
- File `.html` dibuka dengan **Open with Live Server**, dan JavaScript-nya ditulis di file `.js` dengan nama yang sama.
- Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.js`](latihan/00-pemanasan.js)

Ketik ulang `contoh/02-map-filter.js`. Tambahkan satu baris yang menghitung total harga yang murah dengan `reduce`.

**Selesai kalau:**
- [ ] Hasil totalnya 229000.

### Level 1: Nilai mahasiswa

File: [`latihan/01-nilai.js`](latihan/01-nilai.js)

Array `nilai` berisi nilai ujian. Lengkapi empat fungsi: `rataRata(daftar)`, `tertinggi(daftar)` (tanpa `Math.max`, pakai perulangan atau `reduce`), `jumlahLulus(daftar)` (nilai ≥ 60), dan `tambahBonus(daftar, bonus)` yang mengembalikan array baru dengan setiap nilai ditambah bonus tapi maksimal 100.

Jalankan: `node lessons/03-javascript/bab-06-array/latihan/01-nilai.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 2: Rantai method

File: [`latihan/02-rantai.js`](latihan/02-rantai.js)

Lengkapi `totalBelanjaMahal(harga, batas)`: ambil harga yang **lebih dari** `batas`, beri diskon 10%, lalu jumlahkan. Tulis dalam **satu ekspresi** berantai: `harga.filter(...).map(...).reduce(...)`. Lalu lengkapi `tigaTermurah(harga)` yang mengembalikan tiga harga termurah dari kecil ke besar tanpa mengubah array aslinya.

Jalankan: `node lessons/03-javascript/bab-06-array/latihan/02-rantai.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 3: Terbesar kedua dan duplikat

File: [`latihan/03-terbesar-kedua.js`](latihan/03-terbesar-kedua.js)

1. `terbesarKedua(daftar)`: nilai terbesar kedua yang **berbeda** dari yang terbesar, dengan **satu kali telusur** (satu perulangan, tanpa `sort`). Kalau tidak ada, kembalikan `null`.
2. `adaDuplikat(daftar)`: `true` kalau ada nilai yang muncul lebih dari sekali.

Tulis tabel telusur `terbesarKedua([5, 9, 7, 9])` di `jawaban.md` sebelum menulis kode.

Jalankan: `node lessons/03-javascript/bab-06-array/latihan/03-terbesar-kedua.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

## Ringkasan

- Indeks mulai 0. `length`, `push`, `pop`, `includes`, `indexOf`.
- `map` mengubah setiap isi, `filter` menyaring, `find` mencari satu, `reduce` meringkas.
- `sort` dengan pembanding, pada salinan.

Latihan tambahan: [modul logika](../../../labs/programming/logika/README.md) soal 05–08.

Berikutnya: [Bab 7. Objek](../bab-07-objek/materi.md)
