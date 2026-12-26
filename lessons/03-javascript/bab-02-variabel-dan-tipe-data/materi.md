# Bab 2. Variabel dan Tipe Data

**Tujuan.** Baca nilai, bedakan tipenya, lalu hitung keluaran sebelum
menjalankan kode. Ini penting ketika angka yang seharusnya dijumlahkan
ternyata masih berbentuk teks dari formulir.

**Bukti belajar.** Tunjukkan dua masukan yang terlihat sama di layar,
tetapi bertipe berbeda. Jelaskan kapan konversi diperlukan dan uji hasilnya.

> Prasyarat: [Bab 1](../bab-01-javascript-pertama/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

## 2.1 Variabel: kotak berlabel

**Variabel** adalah nama untuk menyimpan nilai, supaya bisa dipakai lagi nanti.

Kode: `contoh/01-variabel.js`

```js
const namaPerpustakaan = "Perpustakaan Kampus";
let jumlahBuku = 120;

console.log(namaPerpustakaan);
console.log(jumlahBuku);

jumlahBuku = jumlahBuku + 5;   // let boleh diisi ulang
console.log(jumlahBuku);

// namaPerpustakaan = "Lain";  // const tidak boleh: TypeError
```

### Penjelasan kode

| Kode | Arti |
|---|---|
| `const namaPerpustakaan = "...";` | Buat variabel yang **tidak bisa diisi ulang**. `=` artinya "isi dengan", bukan "sama dengan". |
| `let jumlahBuku = 120;` | Buat variabel yang **boleh diisi ulang**. |
| `jumlahBuku = jumlahBuku + 5;` | Ambil nilai lama (120), tambah 5, simpan lagi ke variabel yang sama. Tanpa `let` lagi, karena variabelnya sudah ada. |

### Hasilnya

```
Perpustakaan Kampus
120
125
```

**Aturan memilih:** pakai `const` dulu. Ganti ke `let` hanya kalau nilainya memang perlu berubah. Kamu
mungkin melihat `var` di kode lama: jangan dipakai, perilakunya membingungkan.

**Aturan nama:** huruf kecil di awal, kata berikutnya diawali huruf besar (*camelCase*): `jumlahBuku`,
`namaPeminjam`. Tanpa spasi, tidak diawali angka. Beri nama yang menjelaskan isinya: `jumlahBuku`, bukan
`x` atau `data`.

## 2.2 Tipe data

Kode: `contoh/02-tipe-data.js`

```js
const judul = "Laskar Pelangi";   // string
const stok = 3;                     // number
const harga = 85000.5;              // number juga (tidak ada tipe desimal terpisah)
const tersedia = true;              // boolean
let peminjam = null;                // sengaja kosong
let catatan;                        // belum diisi: undefined

console.log(typeof judul, typeof stok, typeof harga, typeof tersedia);
console.log(peminjam, catatan);
console.log(typeof null);
```

| Tipe | Contoh | Keterangan |
|---|---|---|
| `string` | `"Laskar Pelangi"`, `'a'`, `` `teks` `` | Teks |
| `number` | `3`, `85000.5`, `-2` | Semua angka, bulat maupun desimal |
| `boolean` | `true`, `false` | Ya/tidak |
| `null` | `null` | **Sengaja** dikosongkan oleh programmer |
| `undefined` | `undefined` | Belum diisi apa-apa |

Masih ada tipe `object` dan array (bab 6–7).

`console.log` boleh menerima beberapa nilai yang dipisah koma. Nilainya dicetak dalam satu baris dengan spasi di
antaranya.

### Hasilnya

```
string number number boolean
null undefined
object
```

`typeof` memberi tahu tipe sebuah nilai. `typeof null` menghasilkan `"object"`: itu kesalahan lama di
bahasa JavaScript yang dipertahankan supaya website lama tidak rusak. Cukup diingat.

## 2.3 Template string

Kode: `contoh/03-template-string.js`

```js
const judul = "Bumi Manusia";
const stok = 2;

// cara lama: menyambung dengan +
console.log("Buku " + judul + " tersisa " + stok + " eksemplar.");

// template string: backtick ` dan ${...}
console.log(`Buku ${judul} tersisa ${stok} eksemplar.`);
console.log(`Kalau dua dipinjam, tersisa ${stok - 2}.`);
```

### Hasilnya

```
Buku Bumi Manusia tersisa 2 eksemplar.
Buku Bumi Manusia tersisa 2 eksemplar.
Kalau dua dipinjam, tersisa 0.
```

Template string memakai **backtick** `` ` `` (tombol di kiri angka 1), bukan tanda kutip. Di dalam `${...}`
boleh variabel maupun perhitungan. Lebih mudah dibaca daripada menyambung dengan `+`.

## 2.4 Konversi tipe

Kode: `contoh/04-konversi.js`

```js
const dariForm = "15";   // semua isian form berupa string

console.log(dariForm + 5);            // disambung
console.log(Number(dariForm) + 5);    // diubah ke angka dulu
console.log(Number("lima"));          // bukan angka
console.log(String(42) + "!");
console.log(Boolean(0), Boolean(""), Boolean("0"), Boolean(1));
```

### Hasilnya

```
155
20
NaN
42!
false false true true
```

| Kode | Arti |
|---|---|
| `Number("15")` | Ubah teks menjadi angka. Kalau bukan angka, hasilnya `NaN` (*Not a Number*). |
| `String(42)` | Ubah ke teks |
| `Boolean(x)` | Ubah ke `true`/`false`. Yang menjadi `false`: `0`, `""`, `null`, `undefined`, `NaN`, dan `false`. Selain itu `true`, termasuk `"0"`. |

### Kapan JavaScript mengubah tipe sendiri

Kode: `contoh/05-konversi-otomatis.js`

```js
console.log("8" / "2");
console.log("8" - 3);
console.log(5 + 1 + "2");
console.log("2" + 5 + 1);
```

### Hasilnya

```
4
5
62
251
```

- `-`, `*`, dan `/` hanya punya arti berhitung, jadi teks diubah menjadi angka.
- `+` punya dua arti. Kalau salah satu sisinya teks, hasilnya **disambung**.
- Perhitungan berjalan dari kiri. Pada baris ketiga, `5 + 1` menjadi 6 dulu, baru disambung dengan `"2"`. Pada baris
  keempat, `"2" + 5` sudah menjadi teks `"25"`, sehingga 1 ikut disambung.

Jangan mengandalkan perubahan otomatis ini. Pakai `Number()` supaya maksud kodemu jelas.

Kenapa penting: **semua isian form dan data dari URL berbentuk string**. Lupa mengubahnya ke angka adalah
penyebab bug "total belanja jadi 1000050000".

## Kesalahan umum

- Memakai `let` untuk semua variabel.
- `const` lalu mencoba mengisi ulang: `TypeError: Assignment to constant variable`.
- Menjumlah isian form tanpa `Number()`.
- Menulis `${...}` di dalam tanda kutip biasa: tidak diganti, tercetak apa adanya.
- Nama variabel yang tidak menjelaskan isi (`a`, `temp`, `data2`).

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

- File `.js` tanpa pasangan `.html` dijalankan dengan Node dari folder repo, misalnya `node lessons/03-javascript/bab-02-variabel-dan-tipe-data/latihan/01-....js`. Di bagian bawah file ada **uji otomatis**: kerjakan sampai semua baris menampilkan `LULUS`. Jangan ubah bagian uji.
- File `.html` dibuka dengan **Open with Live Server**, dan JavaScript-nya ditulis di file `.js` dengan nama yang sama.
- Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.js`](latihan/00-pemanasan.js)

Ketik ulang `contoh/04-konversi.js`. Sebelum menjalankan, tulis tebakan kelima barisnya di `jawaban.md`.

**Selesai kalau:**
- [ ] Tebakan dicocokkan dengan hasil.

### Level 1: Data buku

File: [`latihan/01-data-buku.js`](latihan/01-data-buku.js)

Buat variabel `judul` ("Negeri 5 Menara"), `penulis` ("Ahmad Fuadi"), `tahun` (2009), dan `tersedia` (true) dengan `const`. Lalu buat variabel `kalimat` berisi template string persis: `Negeri 5 Menara karya Ahmad Fuadi (2009)`.

Jalankan: `node lessons/03-javascript/bab-02-variabel-dan-tipe-data/latihan/01-data-buku.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 2: Total dari isian form

File: [`latihan/02-total.js`](latihan/02-total.js)

Variabel `isianHarga` dan `isianJumlah` di bawah berasal dari form, jadi berbentuk string. Buat variabel `total` berisi harga × jumlah dalam bentuk **number**, dan `pesan` berisi `Total: Rp45000` (tanpa titik ribuan dulu, itu bab 8).

Jalankan: `node lessons/03-javascript/bab-02-variabel-dan-tipe-data/latihan/02-total.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 3: Tebak tipe dan nilai

File: [`latihan/03-tebak.js`](latihan/03-tebak.js)

Untuk setiap variabel `hasilA` sampai `hasilF`, isi `tebakanA` sampai `tebakanF` dengan nilai yang kamu kira **tanpa menjalankan kode dulu**. Baru setelah semua diisi, jalankan. Untuk tebakan yang salah, tulis di `jawaban.md` kenapa.

Jalankan: `node lessons/03-javascript/bab-02-variabel-dan-tipe-data/latihan/03-tebak.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

## Ringkasan

- `const` dulu, `let` kalau perlu berubah, jangan `var`.
- Tipe dasar: string, number, boolean, null, undefined. Cek dengan `typeof`.
- Template string: `` `teks ${nilai}` ``.
- Data dari luar berupa string. Ubah dengan `Number()` sebelum dihitung.

Berikutnya: [Bab 3. Operator dan percabangan](../bab-03-operator-dan-percabangan/materi.md)
