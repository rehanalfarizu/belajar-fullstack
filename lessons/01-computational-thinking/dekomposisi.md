# Dekomposisi, pseudocode, dan tabel telusur

**ID `berpikir` · 30–40 menit · Prasyarat `komputer`**

Kamu akan mengubah permintaan sehari-hari menjadi langkah yang dapat diuji.
Dekomposisi berarti memecah masalah. Pseudocode menulis urutan tindakan dalam
bahasa yang bisa ditinjau sebelum memilih sintaks program.

## Dari kebutuhan ke aturan

Petugas perpustakaan ingin tahu berapa buku yang bisa dipinjam. Masukannya
daftar jumlah stok. Buku dengan stok lebih dari nol dihitung satu kali.
Keluaran adalah jumlah judul yang tersedia. Stok masukan berupa bilangan
bulat nol atau lebih. Daftar kosong menghasilkan nol.

```text
siapkan jumlah tersedia = 0
untuk setiap stok:
  jika stok > 0:
    tambah jumlah tersedia sebanyak 1
kembalikan jumlah tersedia
```

Untuk `[2, 0, 3]`, buat tebakan sebelum membaca tabel.

| Langkah | Stok | Stok lebih besar dari nol | Jumlah tersedia setelah langkah |
|---|---:|---|---:|
| Awal | | | 0 |
| 1 | 2 | ya | 1 |
| 2 | 0 | tidak | 1 |
| 3 | 3 | ya | 2 |

Saat membaca kode berikut, tandai nilai awal, kondisi, dan keluaran fungsi.

```js
function countAvailable(stocks) {
  let available = 0;
  for (const stock of stocks) {
    if (stock > 0) available += 1;
  }
  return available;
}

console.log(countAvailable([2, 0, 3]));
```

`available` adalah akumulator, yaitu nilai yang diperbarui selama perulangan.
Setiap elemen diperiksa sekali. Mengubah syarat menjadi `>= 0` membuat buku
tanpa stok masuk hitungan. Untuk membedakan kedua syarat, gunakan satu judul
dengan stok nol sebagai uji.

## Praktik dan penilaian

1. Telusuri `[]`, `[0]`, dan `[1, 1]`. Tambahkan alasan untuk setiap hasil.
2. Ganti kebutuhan menjadi menghitung jumlah eksemplar, lalu tulis
   pseudocode sendiri. Gunakan `[2, 0, 3]` untuk membuktikan perbedaan hasil.
3. Rancang aturan baru untuk menghitung judul di bawah batas stok yang
   bisa diatur. Uji nilai persis pada batas dan tepat di sisinya.
4. Jelaskan apakah jumlah keluaran dipengaruhi urutan masukan. Buktikan
   dengan satu pasangan daftar yang berisi elemen sama.

Jika nilai penghitung berubah terlalu cepat, telusuri kondisi sebelum
memperbarui akumulator. Lulus setelah bisa menulis pseudocode, kontrak
masukan dan keluaran, serta tiga kasus uji untuk kebutuhan baru.

Lanjut ke [variabel dan tipe JavaScript](../03-javascript/bab-02-variabel-dan-tipe-data/materi.md).
