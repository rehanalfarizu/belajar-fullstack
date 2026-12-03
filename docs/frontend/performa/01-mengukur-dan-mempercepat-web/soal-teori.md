# Soal Teori: Mengukur dan Mempercepat Web

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Metrik mana?

a. Pengguna mengeluh tombol "Tambah ke rak" terasa tidak merespons sesaat setelah diklik.
b. Saat halaman dibuka, teks bergeser ke bawah karena banner promo muncul belakangan.
c. Gambar sampul besar di halaman detail buku baru tampil setelah 5 detik.

## Soal 2: Batas baik

Tulis batas "baik" untuk LCP, INP, dan CLS.

## Soal 3: Lighthouse 98, pengguna mengeluh

Skor Lighthouse di laptopmu 98, tapi pengguna di HP murah mengeluh aplikasinya lambat. Sebutkan dua
alasan yang mungkin dan apa yang kamu lakukan.

## Soal 4: LCP

Halaman beranda: gambar hero 2,8 MB berformat PNG, dengan `loading="lazy"`, dan isi halaman baru
muncul setelah React mengambil data dari API. Sebutkan tiga perbaikan.

## Soal 5: INP

```js
inputCari.addEventListener("input", (e) => {
  const hasil = semuaBuku.filter((b) => cocokRumit(b, e.target.value)); // 20.000 buku, ±250 ms
  tampilkan(hasil);
});
```

Kenapa INP buruk? Sebutkan dua cara memperbaikinya.

## Soal 6: CLS

Daftar ulasan dimuat dari API setelah halaman tampil, dan dimasukkan di atas tombol "Pinjam".
Pengguna sering salah klik. Jelaskan dan perbaiki.

## Soal 7: Bundle

File JavaScript utama 1,2 MB. Bagaimana kamu mencari penyebabnya, dan sebutkan tiga cara
mengecilkannya.
