# Cara Berpikir Saat Memecahkan Masalah

Baca file ini sekali sebelum soal 01, lalu baca ulang setiap kali buntu.
Bahasa pemrograman bisa dipelajari dari dokumentasi. Cara berpikir di bawah
inilah yang membedakan orang yang bisa mengerjakan sendiri dan yang selalu
butuh contekan.

## 1. Empat langkah (dari George Pólya, *How to Solve It*)

| Langkah | Pertanyaan untuk diri sendiri |
|---|---|
| **Pahami** | Inputnya apa? Outputnya apa? Bisa kujelaskan soalnya dengan kata sendiri? Apa kasus tepinya? |
| **Rencanakan** | Pernah lihat soal mirip? Bisa dipecah jadi bagian lebih kecil? Langkahnya apa, dalam bahasa Indonesia? |
| **Kerjakan** | Tulis kode sesuai rencana, satu bagian kecil, jalankan, lalu bagian berikutnya. |
| **Tinjau** | Sudah benar untuk semua kasus? Bisa lebih sederhana? Bisa kujelaskan ke orang lain? |

Kebanyakan orang langsung loncat ke "Kerjakan". Hampir semua kebuntuan
berasal dari langkah "Pahami" yang dilewati.

## 2. Tulis langkah dalam bahasa Indonesia (pseudocode)

```js
// 1. kalau input bukan array, tolak
// 2. siapkan wadah kosong untuk hasil
// 3. untuk tiap item:
//    a. kalau sudah pernah dilihat, lewati
//    b. kalau belum, catat dan masukkan ke hasil
// 4. kembalikan hasil
```

Kalau langkahnya belum bisa kamu tulis, berhentilah menulis kode. Masalahnya
ada di pemahaman, bukan di sintaks.

## 3. Pecah masalah (dekomposisi)

Soal besar hampir selalu gabungan beberapa soal kecil yang sudah kamu kenal.
Soal 20 (ringkas transaksi) = validasi + kelompokkan (soal 10) + jumlahkan +
urutkan. Tanyakan: "bagian terkecil yang bisa kukerjakan sekarang apa?"

## 4. Telusuri dengan tangan (tabel telusur)

Untuk kode yang membingungkan, jadilah komputernya. Catat nilai tiap variabel
setiap baris.

```text
terbesarKedua([3, 9, 5])
langkah | x | pertama   | kedua
awal    | - | -Infinity | -Infinity
1       | 3 | 3         | -Infinity
2       | 9 | 9         | 3
3       | 5 | 9         | 5
```

Cara ini lambat, tapi melatihmu *melihat* yang sebenarnya terjadi.

## 5. Kasus tepi: pikirkan sebelum menulis kode

Daftar yang hampir selalu perlu dicek:

- Kosong: `''`, `[]`, `{}`, `0`
- Satu elemen
- Batas tepat: nilai di garis batas (85 di soal nilai huruf)
- Duplikat
- Negatif, desimal, angka sangat besar
- Tipe salah: string padahal minta angka, `null`, `undefined`
- Data rusak di tengah data yang benar (soal 17)

## 6. Kalau buntu: metode dua dugaan

1. Tulis **yang kuharapkan** dan **yang terjadi**.
2. Buat masalahnya sekecil mungkin: input paling sederhana yang masih salah.
3. Tulis **dua dugaan** penyebabnya.
4. Uji satu per satu (misalnya dengan `console.log` di titik yang dicurigai).
5. Catat penyebab sebenarnya di Log Bug (`latihan-saya/JURNAL.md`).

Menulis langkah 1 saja sering sudah membuat jawabannya ketemu.

## 7. Baca pesan error sampai habis

```text
TypeError: Cannot read properties of undefined (reading 'length')
    at hitung (latihan-saya/logika/05-balik-kata.mjs:4:18)
```

- **Jenis** (`TypeError`): kesalahan tipe data.
- **Isi**: mencoba membaca `.length` dari sesuatu yang `undefined`.
- **Lokasi**: file, baris 4, kolom 18.

Tiga informasi itu biasanya sudah cukup untuk menemukan sumbernya.

## 8. Rasa kompleksitas (Big-O, versi sederhana)

Pertanyaannya: kalau datanya 10 kali lebih banyak, kerjanya bertambah berapa?

| Notasi | Artinya | Contoh di modul |
|---|---|---|
| O(1) | Tetap, berapa pun datanya | Rumus jumlah genap (soal 02, versi lanjutan) |
| O(log n) | Bertambah sangat sedikit | Pencarian biner (soal 14) |
| O(n) | Sebanding dengan data | Satu kali telusur (soal 07, 11) |
| O(n log n) | Sedikit lebih dari sebanding | `.sort()` bawaan |
| O(n²) | Data 10× = kerja 100× | Perulangan bersarang (soal 12 versi pertama, 15) |

Kamu tidak perlu menghitung rumit. Cukup bisa berkata: "ini ada perulangan di
dalam perulangan, jadi bisa lambat untuk data besar."

## 9. Jelaskan dengan suara (2 menit)

Setelah tes lulus, jelaskan tanpa melihat kode:

1. Apa yang dikerjakan fungsi ini?
2. Bagaimana caranya, langkah demi langkah?
3. Kenapa memilih cara ini, dan apa pilihan lainnya?
4. Kasus tepi apa yang ditangani?
5. Satu kesalahan yang kutemui dan cara menemukannya.

Kalau gagap di satu bagian, bagian itu belum kamu pahami. Latih versi
Indonesia dulu, lalu versi Inggris (`latihan-saya/inggris-tmu/jelaskan-kode.md`).

## 10. Tulis ulang dari kosong

Keesokan harinya: `node modul-logika-problem-solving/cek.mjs ulang NN`.
Jawaban lama disimpan ke arsip, dan kamu mulai dari kerangka kosong. Kalau
bisa lulus lagi tanpa melihat jawaban lama, kamu benar-benar paham. Kalau
tidak, kamu baru mengenalinya.
