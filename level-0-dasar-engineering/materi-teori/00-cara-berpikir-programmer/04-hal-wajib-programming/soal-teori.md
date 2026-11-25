# Soal Teori: Hal Wajib dalam Programming

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Input, proses, output

Untuk aplikasi **ojek online saat memesan perjalanan**, sebutkan masing-masing minimal
dua contoh input, proses, dan output.

## Soal 2: Tipe data

Tentukan tipe data yang paling cocok untuk menyimpan:

a. Harga barang
b. Nama pelanggan
c. Status "sudah dibayar atau belum"
d. Daftar nomor kursi bioskop yang dipesan
e. Data satu mahasiswa: NIM, nama, IPK
f. Nomor HP `081234567890`. Hati-hati, jangan buru-buru menjawab "angka".

## Soal 3: Teks atau angka?

Tebak output setiap baris:

```javascript
console.log("5" + 3);
console.log(5 === "5");
console.log(5 == "5");
```

```php
echo "5" + 3;
echo "5" . 3;
```

## Soal 4: Pilih perulangan

Perulangan mana yang paling cocok (`for...of`/`foreach`, `for` dengan penghitung, atau
`while`) untuk:

a. Menjumlahkan semua harga di keranjang.
b. Mencetak nomor antrean 1 sampai 50.
c. Meminta pengguna mengetik password sampai benar.
d. Mencetak setiap tahun kelipatan 4 dari 2000 sampai 2030.

## Soal 5: Berapa kali?

```javascript
let n = 0;
for (let i = 0; i < 10; i += 3) {
  n++;
}
console.log(n);
```

Berapa nilai `n`? Tulis nilai `i` di setiap putaran.

## Soal 6: Perulangan `while`

```javascript
let saldo = 100000;
let bulan = 0;
while (saldo < 150000) {
  saldo = saldo + 20000;
  bulan++;
}
console.log(bulan, saldo);
```

a. Apa output-nya?
b. Kalau baris `saldo = saldo + 20000;` dihapus, apa yang terjadi?

## Soal 7: Mengambil data dari struktur

```javascript
const pesanan = {
  id: 7,
  pelanggan: { nama: "Rina" },
  items: [
    { nama: "Kopi", harga: 15000 },
    { nama: "Roti", harga: 12000 },
  ],
};
```

Tulis kode JavaScript untuk mengambil:

a. Nama pelanggan
b. Nama barang kedua
c. Jumlah barang di pesanan
d. Apa hasilnya kalau menulis `pesanan.items[2]`? Kenapa?
e. Tulis cara mengambil nama barang kedua kalau data ini berupa array PHP.

## Soal 8: Fungsi yang baik

Fungsi berikut bekerja, tapi melanggar aturan fungsi yang baik:

```javascript
function proses(k) {
  let t = 0;
  for (const b of k) {
    t += b.harga * b.jumlah;
  }
  const pajak = t * 0.11;
  console.log("Subtotal: " + t);
  console.log("Pajak: " + pajak);
  console.log("Total: " + (t + pajak));
}
```

Sebutkan minimal tiga masalahnya, lalu usulkan pembagian menjadi beberapa fungsi (cukup
tulis nama fungsi dan tugasnya).

## Soal 9: Nilai yang dianggap salah

Seorang developer memindahkan kode ini dari JavaScript ke PHP:

```javascript
const kode = "0";
if (kode) {
  console.log("ada kode promo");
}
```

```php
$kode = "0";
if ($kode) {
    echo "ada kode promo";
}
```

Apakah keduanya menampilkan pesan yang sama? Jelaskan, dan tulis kondisi yang lebih
jelas untuk mengecek "kode promo diisi atau tidak".

## Soal 10: Menangani kesalahan

Jelaskan dengan kata sendiri: kenapa fungsi `bagi(a, b)` sebaiknya melempar error dengan
pesan jelas saat `b` bernilai 0, padahal JavaScript tidak error dan hanya menghasilkan
`Infinity`?
