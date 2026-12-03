# Array, objek, dan pilihan algoritma

**ID `koleksi` · 35–45 menit · Prasyarat `fungsi`**

Array menyimpan urutan nilai. Objek memasangkan nama properti dengan nilai.
Satu buku dapat diwakili objek dan katalog berisi array buku. Dalam sesi ini
kamu akan memilih representasi data, menelusuri pencarian, dan menguji kasus
yang tidak ditemukan.

```js
const books = [
  { title: "Bumi", stock: 0 },
  { title: "Pulang", stock: 3 },
];

function findStock(records, title) {
  for (const book of records) {
    if (book.title === title) return book.stock;
  }
  return null;
}
```

Tebak hasil untuk `"Bumi"`, `"Pulang"`, dan `"Laut"`. Catat objek
yang diperiksa sebelum `return`. Jika buku ditemukan pada awal daftar,
pelaksanaan berhenti saat itu juga. Jika tidak ditemukan, fungsi membaca
seluruh array dan mengembalikan `null`. Stok nol punya arti berbeda dari
`null`: judulnya ada, eksemplarnya sedang habis.

## Mekanisme dan pilihan

Array menyediakan akses berdasarkan posisi. Daftar ini memakai
pencarian linear, yaitu memeriksa elemen satu demi satu. Jumlah
pemeriksaan terburuk tumbuh sebanding dengan banyaknya elemen, ditulis
`O(n)`. Pencarian biner menyempitkan ruang pencarian dengan memeriksa
titik tengah. Prasyaratnya data telah terurut sesuai kunci pencarian.
Menyiapkan urutan atau indeks juga memerlukan biaya.

Untuk daftar yang sering dicari, pertimbangkan `Map` yang dibuat dari
pasangan judul dan stok. Sebelum memakainya, tentukan apakah judul dapat
diulang. Jika dapat, pilih pengenal yang unik atau simpan beberapa buku
untuk setiap judul. Jika daftar berubah, indeks juga perlu diperbarui.

## Praktik dan penilaian

1. Telusuri satu kasus ditemukan, satu stok nol, dan satu tidak ditemukan.
2. Tambahkan properti kategori. Tulis fungsi yang menghitung total stok
   untuk kategori tertentu. Prediksi hasil sebelum menjalankan.
3. Gunakan [latihan pencarian biner](../../labs/programming/logika/soal/14-pencarian-biner.md)
   untuk membandingkan jumlah pemeriksaan pada daftar yang sama.
4. Jelaskan kapan usaha membangun indeks sepadan. Gunakan contoh daftar
   kecil yang dibaca sekali dan daftar besar dengan pencarian berulang.

Ketika hasil tak sesuai, periksa bentuk elemen, ejaan properti, dan tipe
nilai. Lulus setelah satu fungsi untuk array objek dapat diuji pada daftar
kosong dan sekurangnya dua isi berbeda.

Lanjut ke [laboratorium ringkasan stok](../../labs/fundamentals/stock-summary/README.md).
Gunakan [bab array](../03-javascript/bab-06-array/materi.md)
dan [bab objek](../03-javascript/bab-07-objek/materi.md)
untuk contoh tambahan.
