# Soal Teori: Cara Kerja Komputer dan Web

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Analogi

Pasangkan: CPU, RAM, disk, proses, dengan: gudang, meja kerja, koki, resep yang sedang dimasak.

## Soal 2: Uang

```js
const hargaKopi = 0.1;   // dalam "ribu rupiah"
const hargaRoti = 0.2;
if (hargaKopi + hargaRoti === 0.3) console.log("Total 300 rupiah");
else console.log("Total salah!");
```

Apa yang tercetak? Kenapa? Bagaimana menyimpan harga yang benar?

## Soal 3: Byte

Kolom database `nama` dibatasi 10 **byte**. Mana yang muat: `"Budi Santo"`, `"Renée"`, `"😀😀😀"`?
(Petunjuk: huruf biasa 1 byte, `é` 2 byte, emoji 4 byte.)

## Soal 4: Data hilang

Server Express menyimpan jumlah pengunjung di `let pengunjung = 0;` dan menambahnya setiap request.
Setelah deploy ulang, angkanya kembali 0. Kenapa? Di mana seharusnya disimpan?

## Soal 5: Urutkan

Urutkan yang terjadi saat membuka `https://tokobuku.id/katalog`: HTTP response, DNS, browser
menggambar halaman, server menjalankan kode, koneksi TCP/TLS, HTTP request.

## Soal 6: Baca error

Tebak di tahap mana masalahnya:

a. Browser: "This site can't be reached. DNS_PROBE_FINISHED_NXDOMAIN".
b. Browser: "ERR_CONNECTION_REFUSED" saat membuka `localhost:3000`.
c. Halaman menampilkan "500 Internal Server Error".
d. Temanmu tidak bisa membuka `http://localhost:5173` yang jalan di laptopmu.

## Soal 7: Big-O

Tentukan O(1), O(n), atau O(n²):

a. Mengambil `daftar[0]`.
b. Mencari buku berjudul tertentu dengan perulangan.
c. Mengecek setiap pasangan anggota apakah emailnya sama (perulangan di dalam perulangan).
d. `peta.get(id)` pada `Map`.

## Soal 8: Pilih struktur

Kamu punya 50.000 peminjaman dan ingin tahu, untuk setiap peminjaman, apakah `nim`-nya termasuk
daftar 30.000 anggota yang diblokir. Apa yang kamu pakai untuk daftar anggota yang diblokir, dan
kenapa?
