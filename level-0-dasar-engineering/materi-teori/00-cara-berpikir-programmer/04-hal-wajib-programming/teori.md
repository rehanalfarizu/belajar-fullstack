# Hal Wajib dalam Programming: Konsep yang Sama di Semua Bahasa

> Waktu baca: 30 menit. Topik ini peta besar. Detail tiap konsep dibahas lagi di materi
> JavaScript (Fase 2) dan PHP (jalur Laravel).

## Kenapa ini penting

Repo ini mengajarkan dua jalur: JavaScript (Node + React) dan PHP (Laravel + Vue). Kelihatannya
seperti dua hal yang harus dipelajari dua kali. Sebenarnya tidak.

Hampir semua bahasa pemrograman dibangun dari **sepuluh konsep yang sama**. Yang berbeda
hanya cara menulisnya. Kalau kamu paham konsepnya, pindah bahasa hanya urusan mencari
"cara menulis X di bahasa ini". Kalau hanya hafal sintaks, setiap bahasa baru terasa
seperti mulai dari nol.

Di interview, pewawancara sering bertanya konsep, bukan sintaks: "apa bedanya `==` dan
`===`?", "kapan pakai `for` dan kapan `while`?", "kenapa fungsi sebaiknya punya satu
tugas?". Topik ini menyiapkan jawabannya.

## Gambaran besar: input → proses → output

Setiap program, dari kalkulator sampai aplikasi ojek online, melakukan tiga hal:

1. **Menerima input**: ketikan pengguna, data dari database, file, permintaan dari internet.
2. **Memproses**: menghitung, memeriksa, mengubah, menyusun.
3. **Menghasilkan output**: tampilan di layar, data yang disimpan, respons ke aplikasi lain.

Sepuluh konsep di bawah adalah alat untuk langkah kedua.

## 1. Nilai dan tipe data

Setiap nilai punya **tipe**, dan tipe menentukan apa yang bisa dilakukan dengannya.
Angka bisa dikalikan, teks bisa digabung, benar/salah bisa dipakai untuk memutuskan.

| Jenis | JavaScript | PHP | Contoh |
|---|---|---|---|
| Angka | `number` | `int`, `float` | `15000`, `3.14` |
| Teks | `string` | `string` | `"Kopi"` |
| Benar/salah | `boolean` | `bool` | `true`, `false` |
| Kosong | `null`, `undefined` | `null` | |
| Daftar | array | array | `[1, 2, 3]` |
| Data berlabel | object | array asosiatif, object | `{ nama: "Rina" }` |

Yang paling sering bikin bug adalah **teks yang terlihat seperti angka**. Data dari form
selalu teks. Bahasa yang berbeda memperlakukannya berbeda:

```javascript
console.log("5" + 3); // "53"  JavaScript: + menggabungkan kalau salah satunya teks
```

```php
echo "5" + 3;  // 8    PHP: + selalu menjumlahkan
echo "5" . 3;  // 53   PHP memakai titik untuk menggabungkan teks
```

## 2. Variabel dan konstanta

Variabel adalah **kotak berlabel** untuk menyimpan nilai, supaya bisa dipakai lagi.

```javascript
let jumlah = 2;          // bisa diganti nanti
const HARGA_KOPI = 15000; // tidak boleh diganti
```

```php
$jumlah = 2;             // semua variabel PHP diawali $
const HARGA_KOPI = 15000;
```

Kebiasaan yang baik: pakai `const` sebagai pilihan pertama di JavaScript. Ganti ke `let`
hanya kalau nilainya memang perlu berubah. Kode jadi lebih mudah dibaca, karena pembaca
tahu nilai itu tidak berubah di tengah jalan.

## 3. Operator dan ekspresi

- **Aritmatika**: `+ - * / %`. Operator `%` adalah sisa bagi: `10 % 3` hasilnya 1.
  Dipakai untuk mengecek genap/ganjil dan kelipatan.
- **Perbandingan**: `> < >= <=`, dan untuk "sama dengan":
  - `===` sama nilai **dan** tipe. `5 === "5"` hasilnya `false`.
  - `==` sama nilai setelah tipe disamakan. `5 == "5"` hasilnya `true`.

  Di JavaScript dan PHP, biasakan `===`. Penyamaan tipe otomatis sering memberi hasil
  yang mengejutkan.
- **Logika**: `&&` (dan), `||` (atau), `!` (bukan).

## 4. Kondisi: memilih jalan

Program memutuskan berdasarkan nilai `true` atau `false`.

```javascript
function nilaiHuruf(nilai) {
  if (nilai >= 80) return "A";
  if (nilai >= 70) return "B";
  if (nilai >= 60) return "C";
  return "D";
}
```

```php
function nilaiHuruf(int $nilai): string
{
    if ($nilai >= 80) {
        return "A";
    }
    if ($nilai >= 70) {
        return "B";
    }
    if ($nilai >= 60) {
        return "C";
    }
    return "D";
}
```

Logikanya sama persis. Urutannya penting: cek syarat paling ketat dulu.

Hati-hati dengan nilai yang dianggap "salah" (*falsy*). Kedua bahasa tidak selalu setuju:

| Nilai | JavaScript | PHP |
|---|---|---|
| `""` (teks kosong) | salah | salah |
| `"0"` | **benar** | **salah** |
| `0` | salah | salah |

## 5. Perulangan: mengulang tanpa menyalin

Kapan pakai yang mana:

| Bentuk | Pakai saat | Contoh |
|---|---|---|
| `for...of` (JS) / `foreach` (PHP) | Mengolah **setiap** isi daftar | Total keranjang |
| `for` dengan penghitung | Butuh nomor urut, atau melangkah tidak satu-satu | Cetak 1 sampai 100 |
| `while` | Tidak tahu berapa kali, tahunya **sampai kapan** | Menabung sampai saldo cukup |

```javascript
let saldo = 100000;
let bulan = 0;
while (saldo < 150000) {
  saldo = saldo + 20000;
  bulan++;
}
console.log(bulan, saldo); // 3 160000
```

Bahaya terbesar perulangan adalah **tidak pernah berhenti**. Di setiap `while`, pastikan
ada sesuatu di dalamnya yang membuat syaratnya suatu saat bernilai `false`.

## 6. Fungsi: memberi nama pada sekumpulan langkah

Fungsi punya **input** (parameter), **proses**, dan **output** (`return`). Tiga aturan
yang membuat fungsi mudah dipahami:

1. **Satu tugas.** `hitungSubtotal` menghitung, bukan sekalian mencetak struk.
2. **Nama berupa kata kerja** yang menjelaskan tugasnya: `hitungOngkir`, `cariProduk`,
   `bolehUjian`.
3. **Kembalikan hasil**, jangan hanya menampilkannya. Hasil yang dikembalikan bisa
   dipakai lagi, diuji, dan ditampilkan di mana saja.

## 7. Struktur data: daftar dan data berlabel

Dua bentuk ini, dan gabungannya, mewakili hampir semua data aplikasi:

```javascript
const keranjang = [
  { nama: "Kopi", harga: 15000, jumlah: 2 },
  { nama: "Roti", harga: 12000, jumlah: 1 },
];

let total = 0;
for (const barang of keranjang) {
  total += barang.harga * barang.jumlah;
}
console.log(total); // 42000
```

```php
$keranjang = [
    ["nama" => "Kopi", "harga" => 15000, "jumlah" => 2],
    ["nama" => "Roti", "harga" => 12000, "jumlah" => 1],
];

$total = 0;
foreach ($keranjang as $barang) {
    $total += $barang["harga"] * $barang["jumlah"];
}
echo $total; // 42000
```

Bentuk "daftar berisi data berlabel" ini persis bentuk **JSON**, format yang dipakai API
untuk bertukar data. Data pesanan dari server, daftar produk di React, hasil query
database yang dikirim Laravel: semuanya berbentuk seperti ini.

## 8. Menangani kesalahan

Program yang baik tidak hanya benar untuk input yang benar, tapi juga **jelas** saat
inputnya salah. Dua kebiasaan:

- **Periksa input di awal** (validasi), sebelum dipakai.
- **Lempar error dengan pesan yang jelas** kalau ada yang tidak bisa diproses, lalu
  tangkap di tempat yang tahu harus berbuat apa.

```javascript
function bagi(a, b) {
  if (b === 0) {
    throw new Error("Pembagi tidak boleh nol");
  }
  return a / b;
}

try {
  console.log(bagi(10, 0));
} catch (error) {
  console.log("Gagal:", error.message); // Gagal: Pembagi tidak boleh nol
}
```

Tanpa pengecekan itu, JavaScript diam-diam menghasilkan `Infinity`, sedangkan PHP 8
langsung berhenti dengan error `Division by zero`. Dua bahasa, dua perilaku. Pengecekan
sendiri membuat perilakunya jelas di keduanya.

## 9. Nama yang jelas dan kode yang rapi

Kode dibaca jauh lebih sering daripada ditulis. Nama variabel `x`, `data2`, `temp`
memaksa pembaca menebak. Aturan lengkapnya ada di
[materi kode rapi](../../06-kode-rapi-dan-struktur-folder.md).

## 10. Hal wajib di luar kode

Programmer yang bisa bekerja mandiri juga menguasai:

- **Terminal**: berpindah folder, menjalankan program, membaca output.
- **Git**: menyimpan riwayat dan bekerja bersama orang lain.
- **Membaca dokumentasi**: [MDN](https://developer.mozilla.org/id/) untuk JavaScript,
  [php.net](https://www.php.net/manual/en/) untuk PHP. Biasakan mencari di sana sebelum
  bertanya ke AI.
- **Membaca pesan error** (lihat [membaca kode](../02-membaca-kode/teori.md)).

## Kesalahan umum

- **Menghafal sintaks tanpa paham konsep.** Begitu pindah bahasa, semuanya hilang.
- **Mengira semua bahasa sama persis.** Konsepnya sama, perilaku detailnya bisa beda
  (lihat `"0"` dan pembagian dengan nol di atas).
- **Fungsi yang melakukan semuanya.** Menghitung, mengecek, menyimpan, dan mencetak
  dalam satu fungsi 80 baris.
- **Tidak memikirkan input yang salah.** Program hanya diuji dengan data yang "manis".

## Ringkasan

- Program = input → proses → output.
- Sepuluh konsep: tipe data, variabel, operator, kondisi, perulangan, fungsi, struktur
  data, penanganan error, penamaan, dan alat kerja (terminal, Git, dokumentasi).
- JavaScript dan PHP memakai konsep yang sama dengan tulisan berbeda.
- Biasakan `===`, `const`, fungsi satu tugas, dan validasi input.

## Lanjut

- Jalur JavaScript: [materi teori JavaScript](../../../../level-1-dasar-web/materi-teori/03-javascript-fundamental/README.md).
- Jalur PHP: [materi teori PHP dasar](../../../../level-2-backend-laravel/materi-teori/01-php-dasar/README.md).
- Latihan konsep dengan tes otomatis: [modul logika](../../../../modul-logika-problem-solving/README.md).
