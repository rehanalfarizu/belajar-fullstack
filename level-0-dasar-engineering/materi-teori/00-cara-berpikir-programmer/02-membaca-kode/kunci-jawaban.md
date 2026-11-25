# Kunci Jawaban: Membaca Kode

Semua output di sini sudah dicek dengan menjalankan kodenya di Node.js. Setelah
mencocokkan, jalankan sendiri kodenya untuk membuktikan.

---

## Soal 1

Output: `8 5`.

`b = a` menyalin angka 5 ke `b`. Setelah itu `a` diubah jadi 8, tapi `b` tetap 5 karena
angka disalin nilainya.

## Soal 2

a.

| Putaran | `angka` | `angka > terbesar`? | `terbesar` |
|---|---|---|---|
| awal | | | 3 |
| 1 | 3 | tidak (3 > 3 salah) | 3 |
| 2 | 7 | ya | 7 |
| 3 | 2 | tidak | 7 |
| 4 | 9 | ya | 9 |
| 5 | 4 | tidak | 9 |

b. `9`.

c. "Mencari angka terbesar di dalam daftar."

Perhatikan putaran 1: angka pertama dibandingkan dengan dirinya sendiri. Tidak salah,
hanya satu putaran yang tidak perlu.

## Soal 3

a. Dua baris:

```text
Halo Rina
undefined
```

b.

```javascript
function sapa(nama) {
  return "Halo " + nama;
}
```

Sekarang `hasil` berisi `"Halo Rina"`, dan baru tampil saat `console.log(hasil)`.

## Soal 4

a. `x("Amikom")` → **3** (a, i, o). `x("")` → **0**. Huruf besar "A" tetap dihitung karena
   teksnya diubah ke huruf kecil dulu dengan `toLowerCase()`.

b. "Menghitung jumlah huruf vokal dalam sebuah teks, tanpa membedakan huruf besar dan kecil."

c. Contoh: `hitungVokal(teks)` dan `jumlahVokal`. Nama yang baik membuat soal 4b tidak
   perlu dijawab lagi oleh orang yang membaca kodenya.

## Soal 5

a. Yang ditampilkan **5000**. Seharusnya 10.000 × 2 + 5.000 × 1 = **25.000**.

b. Bug ada di `let i = 1`. Index array dimulai dari **0**, jadi barang pertama terlewat.
   Perbaikan: `let i = 0`. Atau hindari index sama sekali:

```javascript
for (const barang of keranjang) {
  total += barang.harga * barang.jumlah;
}
```

Bug "kurang satu" seperti ini (*off-by-one*) sangat umum, dan paling mudah ditemukan
lewat tabel telusur.

## Soal 6

Output: `dalam luar`.

`let pesan` di dalam fungsi membuat variabel baru yang hanya berlaku di dalam fungsi
`ubah`. Variabel `pesan` di luar adalah variabel yang berbeda, jadi tidak tersentuh.

## Soal 7

Output: `2`.

`keranjangB = keranjangA` tidak membuat keranjang baru. Keduanya memegang alamat rumah
yang sama. Saat `keranjangB` menambah "pulpen" ke dalam rumah itu, `keranjangA` yang
datang ke alamat yang sama juga melihat dua barang.

## Soal 8

a. File `hitung.js`, baris **8**, kolom 30.

b. Ada kode seperti `sesuatu.harga` di baris itu, dan `sesuatu` bernilai `undefined`.
   Misalnya `keranjang[i].harga` ketika `keranjang[i]` tidak ada.

c. `cetakStruk` di `struk.js` baris **15**.

d. Contoh kemungkinan:

   - Perulangan berjalan satu kali terlalu banyak (`i <= keranjang.length` alih-alih
     `<`), sehingga membaca elemen yang tidak ada.
   - Data yang dikirim dari `cetakStruk` bentuknya berbeda dari dugaan, misalnya
     `{ items: [...] }` padahal `hitungSubtotal` mengharapkan array langsung.
   - Ada barang di keranjang yang memang kosong atau `null`.

   Yang dicek pertama: tampilkan isi data yang diterima `hitungSubtotal`
   (`console.log(keranjang)` di awal fungsi), lalu lihat baris 8.

## Soal 9

Urutan yang masuk akal:

1. `index.js`: cari di mana route pesanan dipasang, misalnya `app.use("/api/pesanan", ...)`.
2. `routes/pesanan.routes.js`: cari endpoint yang menghasilkan total (misalnya
   `POST /` atau `GET /:id`) dan controller yang dipanggil.
3. `controllers/pesanan.controller.js`: lihat data apa yang diambil dari request dan
   dikirim ke service.
4. `services/pesanan.service.js`: **kemungkinan besar bug ada di sini**, karena aturan
   bisnis seperti menghitung total biasanya ditaruh di service.
5. `repositories/pesanan.repository.js`: cek kalau ternyata data dari database yang
   salah, misalnya query lupa mengambil kolom diskon.

Kalau kamu menjawab "langsung ke service", itu juga masuk akal, asalkan kamu tahu
alasannya: service adalah tempat aturan bisnis.
