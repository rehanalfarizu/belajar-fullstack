# Teori — Menyimpan banyak data dengan array dan objek

**Setelah membaca ini kamu bisa** menyimpan data beberapa sensor, mengambil bagian
yang dibutuhkan, dan membedakan "nilainya nol" dari "datanya tidak ada".

## Masalahnya

Satu sensor punya nama ruang, suhu, dan baterai. Kalau disimpan di variabel terpisah,
sepuluh sensor butuh tiga puluh variabel.

## Gambaran

```text
sensor (array)
├── [0] { ruang: "kamar", baterai: 80 }   ◄ satu objek = satu sensor
├── [1] { ruang: "dapur", baterai: 0 }
└── [2] { ruang: "teras", baterai: 45 }
```

| Istilah | Arti sederhana | Cara membaca isinya |
|---|---|---|
| Array | Daftar berurutan | dengan nomor: `sensor[0]` |
| Objek | Satu data dengan beberapa keterangan | dengan nama: `sensor[0].ruang` |
| Properti | Satu keterangan di dalam objek | `ruang`, `baterai` |

Bentuk "array berisi objek" akan terus kamu temui: data dari API, baris database, dan
isi tabel di React.

## Contoh: membaca data

```js
const sensor = [
  { ruang: "kamar", baterai: 80 },
  { ruang: "dapur", baterai: 0 },
];

console.log(sensor.length);
console.log(sensor[1].ruang);
console.log(sensor[5]);
```

Hasilnya:

```text
2
dapur
undefined
```

Posisi 5 tidak ada, jadi hasilnya `undefined`. Menulis `sensor[5].ruang` akan
menimbulkan galat, karena tidak ada objek yang bisa dibaca.

## Membuat daftar baru dari daftar lama

```js
const sensor = [
  { ruang: "kamar", baterai: 80 },
  { ruang: "dapur", baterai: 0 },
];
const daftarBaterai = [];

for (const item of sensor) {
  daftarBaterai.push(item.baterai);
}

console.log(daftarBaterai);
console.log(sensor.length);
```

Hasilnya:

```text
[ 80, 0 ]
2
```

- `push` menambahkan satu nilai ke **akhir** array.
- Data lama tidak berubah, karena hasilnya dikumpulkan di array baru.
- Urutannya sama dengan aslinya, karena dibaca dari depan.
- Kalau hanya sebagian yang diambil, taruh `if` di dalam perulangan.

Perlu mengembalikan dua hasil? Siapkan dua variabel sebelum perulangan, lalu
gabungkan di akhir: `return { ruangLemah, jumlah }`.

## Mencari satu data

```js
const sensor = [
  { ruang: "kamar", baterai: 80 },
  { ruang: "dapur", baterai: 0 },
];

const dapur = sensor.find((item) => item.ruang === "dapur");
const garasi = sensor.find((item) => item.ruang === "garasi");

console.log(dapur);
console.log(garasi);
console.log(garasi?.baterai);
```

Hasilnya:

```text
{ ruang: 'dapur', baterai: 0 }
undefined
undefined
```

- `find` memeriksa satu per satu dan menyerahkan data pertama yang cocok.
- `(item) => item.ruang === "dapur"` adalah fungsi singkat. Bacalah: "untuk setiap
  `item`, apakah ruangnya dapur?"
- `?.` membaca properti hanya kalau objeknya ada. Kalau tidak ada, hasilnya
  `undefined`, bukan galat.

## Nol tidak sama dengan tidak ada

Baterai dapur bernilai 0. Itu data yang **sah**. Garasi tidak ditemukan, jadi datanya
**tidak ada**. Dua tanda berikut memperlakukannya berbeda:

| Nilai di kiri | `nilai \|\| "cadangan"` | `nilai ?? "cadangan"` |
|---|---|---|
| `80` | `80` | `80` |
| `0` | `"cadangan"` | `0` |
| `""` | `"cadangan"` | `""` |
| `undefined` | `"cadangan"` | `"cadangan"` |
| `null` | `"cadangan"` | `"cadangan"` |

`||` mengganti semua nilai yang dianggap "salah", termasuk 0. `??` hanya mengganti
`null` dan `undefined`.

## Kesalahan yang sering terjadi

| Gejala | Penyebab | Cara memeriksa |
|---|---|---|
| `Cannot read properties of undefined` | Objeknya tidak ada | Tampilkan objeknya sebelum membaca properti |
| Properti `undefined` | Nama properti salah eja | Tampilkan seluruh objek |
| Data asli ikut berubah | Mengubah array atau objek asal | Kumpulkan hasil di array baru |
| Nilai 0 dianggap kosong | Memakai `\|\|` | Lihat tabel di atas |

## Coba utak-atik

Buat berkas `progress/workspace/praktik/coba.mjs` untuk bereksperimen. Pakai contoh `daftarBaterai` di atas.
Salin kodenya ke berkas itu, lalu jalankan dengan
`node progress/workspace/praktik/coba.mjs`.

Ubah **satu hal** setiap kali. Tulis tebakanmu, jalankan, lalu kembalikan kodenya
seperti semula sebelum percobaan berikutnya.

| Percobaan | Tebak dulu |
|---|---|
| 1. Ganti `item.baterai` menjadi `item.ruang` | Apa isi daftar barunya? |
| 2. Ganti `item.baterai` menjadi `item.batere` | Apakah programnya gagal? |
| 3. Tambahkan `if (item.baterai > 0)` di depan `daftarBaterai.push` | Berapa isi daftar baru dan berapa isi `sensor`? |

<details>
<summary>Hasil percobaan</summary>

1. `[ 'kamar', 'dapur' ]`. Properti yang dibaca menentukan isinya.
2. Tidak gagal, tetapi isinya `[ undefined, undefined ]`. Salah eja properti tidak menimbulkan galat, jadi mudah terlewat.
3. Daftar baru berisi `[ 80 ]`, sedangkan `sensor` tetap 2. Data asal tidak berubah.

</details>

Terakhir, buat satu percobaanmu sendiri. Tulis apa yang kamu ubah dan apa yang kamu
pelajari darinya.

## Cek paham

Kenapa sensor dengan baterai 0 harus dilaporkan berbeda dari sensor yang tidak
ditemukan?

<details>
<summary>Jawaban</summary>

Baterai 0 berarti sensornya ada dan perlu diisi. Tidak ditemukan berarti nama
ruangnya salah atau sensornya belum terdaftar. Tindakannya berbeda.

</details>

## Hasil nyata: pemantau suhu, bagian 8

Buat `progress/workspace/pemantau-suhu/ruangan.mjs` dengan data berikut:

| ruang | suhu |
|---|---:|
| kamar | 31 |
| dapur | 34 |
| teras | 27 |

Program menerima nama ruang sebagai argumen.

| Argumen | Hasil yang harus muncul |
|---|---|
| tanpa argumen | `Perlu dicek: kamar, dapur` (semua ruang di atas 30) |
| `teras` | `teras: 27 derajat` |
| `garasi` | `garasi: tidak terdaftar` |

Petunjuk: `["a", "b"].join(", ")` menghasilkan teks `a, b`.

**Selesai kalau** ketiga hasil cocok. Ubah suhu teras menjadi 0 dan pastikan hasilnya
`teras: 0 derajat`.

## Sebelum mengerjakan latihan

Data buku pada latihan berbentuk `{ title, stock }`: `title` adalah judul dan `stock`
adalah jumlah stok. Stok selalu bilangan bulat 0 atau lebih, dan tidak ada judul yang
sama dalam satu daftar. Kata **threshold** berarti ambang atau batas.

Lanjut ke [contoh kode](02-contoh/contoh.mjs). Penjelasan lebih dalam ada di
[materi lengkap](../../../../lessons/02-programming-fundamentals/koleksi.md).
