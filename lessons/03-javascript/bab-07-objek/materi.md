# Bab 7. Objek

**Tujuan.** Gunakan properti bernama untuk mewakili satu buku, lalu telusuri
data yang dibaca atau diubah ketika buku berada di dalam array.

**Bukti belajar.** Prediksi perbedaan antara stok bernilai nol dan
properti yang tidak ada. Buktikan hasilnya dalam sebuah contoh yang
bisa kamu jalankan.

> Prasyarat: [Bab 6](../bab-06-array/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Array menyimpan daftar. **Objek** menyimpan satu benda dengan banyak keterangan: buku punya judul, penulis,
tahun, stok. Data dari server hampir selalu berbentuk **array berisi objek**.

## 7.1 Membuat dan memakai objek

Kode: `contoh/01-objek.js`

```js
const buku = {
  judul: "Laskar Pelangi",
  penulis: "Andrea Hirata",
  tahun: 2005,
  tersedia: true,
};

console.log(buku.judul);
console.log(buku["penulis"]);
console.log(buku.isbn);         // properti yang tidak ada

buku.stok = 3;                  // tambah properti
buku.tersedia = false;          // ubah properti
console.log(buku);
```

### Hasilnya

```
Laskar Pelangi
Andrea Hirata
undefined
{
  judul: 'Laskar Pelangi',
  penulis: 'Andrea Hirata',
  tahun: 2005,
  tersedia: false,
  stok: 3
}
```

| Kode | Arti |
|---|---|
| `{ judul: "...", tahun: 2005 }` | Objek berisi pasangan **kunci: nilai** (properti), dipisah koma |
| `buku.judul` | Ambil nilai properti |
| `buku["penulis"]` | Cara lain. Berguna kalau nama properti ada di variabel: `buku[namaKolom]` |
| `buku.isbn` | Properti yang tidak ada: `undefined` |
| `buku.stok = 3` | Tambah atau ubah properti |

Koma setelah properti terakhir (`tersedia: true,`) boleh, dan memudahkan menambah baris.

## 7.2 Array berisi objek

Kode: `contoh/02-array-objek.js`

```js
const katalog = [
  { judul: "Laskar Pelangi", kategori: "fiksi", stok: 3 },
  { judul: "Sapiens", kategori: "nonfiksi", stok: 0 },
  { judul: "Bumi Manusia", kategori: "fiksi", stok: 1 },
];

const tersedia = katalog.filter((b) => b.stok > 0);
console.log(tersedia.map((b) => b.judul));

const totalStok = katalog.reduce((jumlah, b) => jumlah + b.stok, 0);
console.log("Total stok:", totalStok);

const dicari = katalog.find((b) => b.judul === "Sapiens");
console.log(dicari);
```

### Hasilnya

```
[ 'Laskar Pelangi', 'Bumi Manusia' ]
Total stok: 4
{ judul: 'Sapiens', kategori: 'nonfiksi', stok: 0 }
```

Ini bentuk data yang akan kamu temui setiap hari: daftar buku, daftar transaksi, daftar pengguna. Semua
method array dari bab 6 dipakai, dengan `b.properti` di dalam fungsinya.

## 7.3 Destructuring, spread, dan `Object.*`

Kode: `contoh/03-destructuring-spread.js`

```js
const anggota = { nama: "Sari", nim: "22.11.4567", prodi: "Informatika" };

// destructuring: ambil beberapa properti sekaligus ke variabel
const { nama, prodi } = anggota;
console.log(nama, prodi);

// spread: salin lalu ubah, objek asli tetap
const pindah = { ...anggota, prodi: "Sistem Informasi" };
console.log(anggota.prodi, "->", pindah.prodi);

// dari objek ke daftar
console.log(Object.keys(anggota));
console.log(Object.entries(anggota));
```

### Hasilnya

```
Sari Informatika
Informatika -> Sistem Informasi
[ 'nama', 'nim', 'prodi' ]
[
  [ 'nama', 'Sari' ],
  [ 'nim', '22.11.4567' ],
  [ 'prodi', 'Informatika' ]
]
```

| Kode | Arti |
|---|---|
| `const { nama, prodi } = anggota;` | Buat variabel `nama` dan `prodi` dari properti yang namanya sama |
| `{ ...anggota, prodi: "..." }` | Salin semua properti, lalu timpa `prodi`. Objek asli **tidak** berubah. |
| `Object.keys(obj)` | Array nama properti |
| `Object.entries(obj)` | Array pasangan `[kunci, nilai]` |

Destructuring juga bisa di parameter fungsi: `function kartu({ nama, nim }) { ... }`.

## 7.4 Method dan `this`

Kode: `contoh/04-method.js`

```js
const keranjang = {
  isi: [],
  tambah(judul) {
    this.isi.push(judul);
  },
  jumlah() {
    return this.isi.length;
  },
};

keranjang.tambah("Laskar Pelangi");
keranjang.tambah("Sapiens");
console.log(keranjang.jumlah(), keranjang.isi);
```

### Hasilnya

```
2 [ 'Laskar Pelangi', 'Sapiens' ]
```

Fungsi yang menjadi properti objek disebut **method**. Di dalamnya, `this` berarti "objek ini". Pola
objek dengan method dikembangkan menjadi `class` di bab 15.

## 7.5 Tiga hal yang sering tertukar

Kode: `contoh/05-salinan-dan-nol.js`

```js
const asli = { nama: "Sari", stok: 0 };

const namaKedua = asli;          // bukan salinan
const salinan = { ...asli };     // salinan

namaKedua.stok = 5;
console.log(asli.stok, salinan.stok);

// nilai 0 berbeda dengan properti yang tidak ada
console.log(salinan.stok, salinan.harga);
console.log(salinan.stok ?? "belum diisi", salinan.harga ?? "belum diisi");

// nama properti yang tersimpan di variabel
const kolom = "nama";
console.log(salinan[kolom], salinan.kolom);
```

### Hasilnya

```
5 0
0 undefined
0 belum diisi
Sari undefined
```

**1. Nama kedua dan salinan.** Tanda `=` pada objek tidak menyalin isinya.

```
asli ─────────┐
              ├──► { nama: "Sari", stok: 5 }
namaKedua ────┘

salinan ─────────► { nama: "Sari", stok: 0 }
```

Mengubah lewat `namaKedua` ikut mengubah `asli`, karena keduanya menunjuk objek yang sama. `salinan` tidak terpengaruh.

**2. Nol dan tidak ada.** Stok 0 berarti datanya ada dan jumlahnya nol. `undefined` berarti propertinya tidak pernah
diisi. Tanda `??` memakai nilai pengganti **hanya** untuk `null` dan `undefined`, sehingga 0 tetap 0.

**3. Titik dan kurung siku.** `salinan[kolom]` membaca properti yang namanya **tersimpan di** `kolom`, yaitu `nama`.
`salinan.kolom` mencari properti yang benar-benar bernama `kolom`, dan itu tidak ada.

## Kesalahan umum

- Lupa koma antarproperti.
- `buku.nama judul` (spasi) atau `buku.tahun-terbit`: nama dengan spasi atau tanda hubung harus pakai
  kurung siku `buku["tahun-terbit"]`. Lebih baik pakai camelCase.
- Mengira `const pindah = anggota;` membuat salinan. Itu hanya nama kedua untuk **objek yang sama**:
  mengubah `pindah` ikut mengubah `anggota`. Salin dengan spread.
- Mencetak objek dengan `"Data: " + buku`, hasilnya `Data: [object Object]`. Pakai
  `console.log("Data:", buku)`.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

- File `.js` tanpa pasangan `.html` dijalankan dengan Node dari folder repo, misalnya `node lessons/03-javascript/bab-07-objek/latihan/01-....js`. Di bagian bawah file ada **uji otomatis**: kerjakan sampai semua baris menampilkan `LULUS`. Jangan ubah bagian uji.
- File `.html` dibuka dengan **Open with Live Server**, dan JavaScript-nya ditulis di file `.js` dengan nama yang sama.
- Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.js`](latihan/00-pemanasan.js)

Ketik ulang `contoh/02-array-objek.js`, lalu tambahkan satu baris yang mencetak judul buku fiksi saja.

**Selesai kalau:**
- [ ] Tercetak `[ 'Laskar Pelangi', 'Bumi Manusia' ]`.

### Level 1: Ringkasan katalog

File: [`latihan/01-katalog.js`](latihan/01-katalog.js)

Dengan array `katalog`, lengkapi: `judulTersedia(k)` (array judul yang stoknya > 0), `cariPenulis(k, nama)` (array judul karya penulis itu), dan `totalNilai(k)` (jumlah harga × stok semua buku).

Jalankan: `node lessons/03-javascript/bab-07-objek/latihan/01-katalog.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 2: Kelompokkan

File: [`latihan/02-kelompok.js`](latihan/02-kelompok.js)

Lengkapi `hitungPerKategori(k)` yang mengembalikan **objek** jumlah buku per kategori, misalnya `{ fiksi: 2, nonfiksi: 1 }`. Lalu `kelompokkan(k)` yang mengembalikan objek berisi **array judul** per kategori. Petunjuk: mulai dari objek kosong `{}`, dan pakai `obj[kategori]` karena nama kategorinya ada di variabel.

Jalankan: `node lessons/03-javascript/bab-07-objek/latihan/02-kelompok.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 3: Pinjam tanpa mengubah data asli

File: [`latihan/03-pinjam.js`](latihan/03-pinjam.js)

Lengkapi `pinjam(katalog, judul)` yang mengembalikan **katalog baru** di mana stok buku itu berkurang 1. Aturan: katalog asli tidak boleh berubah (pakai `map` dan spread); kalau buku tidak ditemukan atau stoknya 0, kembalikan katalog yang sama (boleh salinan) tanpa perubahan. Tulis di `jawaban.md` kenapa "tidak mengubah data asli" penting (petunjuk: React di Kelas React bergantung pada ini).

Jalankan: `node lessons/03-javascript/bab-07-objek/latihan/03-pinjam.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

## Ringkasan

- Objek `{ kunci: nilai }`, akses dengan `.` atau `[ ]`.
- Array berisi objek + `filter`/`map`/`find`/`reduce` adalah pola utama mengolah data.
- Destructuring untuk mengambil, spread untuk menyalin tanpa mengubah aslinya.

Latihan tambahan: [modul logika](../../../labs/programming/logika/README.md) soal 09–12.

Berikutnya: [Bab 8. String, angka, dan tanggal](../bab-08-string-angka-tanggal/materi.md)
