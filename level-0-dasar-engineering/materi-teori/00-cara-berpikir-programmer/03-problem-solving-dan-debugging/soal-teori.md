# Soal Teori: Problem Solving dan Debugging

Kerjakan di kertas tanpa membuka [teori](teori.md), lalu cocokkan dengan
[kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Urutkan langkah debugging

Urutkan langkah berikut sesuai cara yang benar:

- A. Ubah satu hal, lalu jalankan lagi.
- B. Pasang `console.log` untuk mempersempit lokasi bug.
- C. Pastikan bug bisa dimunculkan lagi dengan input yang sama.
- D. Tulis dua dugaan penyebab.
- E. Baca pesan error sampai habis.
- F. Catat di jurnal dan tambahkan pengecekan supaya tidak terulang.

## Soal 2: Tebak hasil, lalu diagnosis

```javascript
const nilai = [70, "80", 90];
let total = 0;
for (const v of nilai) {
  total += v;
}
console.log(total);
```

a. Apa yang ditampilkan? (Telusuri putaran demi putaran.)
b. Dari mana kemungkinan data seperti `"80"` berasal di aplikasi nyata?
c. Perbaiki kodenya.

## Soal 3: Gejala atau penyebab?

Fungsi `hitungDiskon` menghasilkan `NaN` karena data pesanan memakai properti `totl`
(salah ketik), bukan `total`. Tiga teman mengusulkan perbaikan:

- Teman A: `return (pesanan.total || 0) * 0.1;`
- Teman B: memperbaiki data menjadi `total`, lalu menambahkan pengecekan di awal fungsi
  yang melempar error jelas kalau `total` tidak ada.
- Teman C: membungkus pemanggilan fungsi dengan `try { ... } catch {}` kosong.

Mana yang memperbaiki penyebab? Apa masalah dari dua usulan lainnya?

## Soal 4: Persempit dengan membelah dua

Sebuah fungsi punya 80 baris, dan hasil akhirnya salah. Kamu memasang `console.log` di
baris 40 dan nilainya **sudah salah** di sana.

a. Di bagian mana bug kemungkinan besar berada?
b. Di baris berapa kamu memasang `console.log` berikutnya?
c. Kira-kira berapa kali membelah dua sampai tinggal sekitar 5 baris tersangka?

## Soal 5: Pilih tersangka utama

Pasangkan gejala dengan tersangka yang paling mungkin.

| Gejala | Tersangka |
|---|---|
| 1. Total keranjang selalu kurang satu barang | A. Variabel `.env` belum diisi di server |
| 2. Aplikasi jalan di laptop, tapi di server gagal konek database | B. Angka dari form masih teks |
| 3. `jumlah + 1` menghasilkan `"51"` | C. Perulangan mulai dari index 1 |
| 4. Kemarin jalan, hari ini error setelah kamu mengubah beberapa file | D. Lihat `git diff` |

## Soal 6: Kenapa dua dugaan?

Jelaskan dalam 2–3 kalimat kenapa sebaiknya menulis **dua** dugaan sebelum mengubah kode,
bukan langsung menguji dugaan pertama yang terpikir.

## Soal 7: Menulis pertanyaan yang baik

Kamu buntu 40 menit. Halaman daftar produk di React kosong, padahal API mengembalikan
data saat dicek di Postman. Di console browser tidak ada error merah. Kamu sudah
mengecek: (1) URL fetch sudah benar, (2) `console.log(data)` setelah fetch menampilkan
array berisi 5 produk.

Tulis pertanyaan untuk teman atau AI dengan format: yang ingin dicapai, yang diharapkan,
yang terjadi, yang sudah dicoba, pertanyaan.

## Soal 8: Pólya

Masalah: "Buat fungsi yang menerima tanggal lahir dan mengembalikan umur dalam tahun."

Tuliskan apa yang kamu lakukan di setiap langkah Pólya (pahami, rencanakan, jalankan,
periksa). Di langkah "pahami", sebutkan minimal dua kasus tepi.
