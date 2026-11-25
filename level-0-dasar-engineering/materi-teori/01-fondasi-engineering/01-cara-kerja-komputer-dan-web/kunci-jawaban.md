# Kunci Jawaban: Cara Kerja Komputer dan Web

Hasil `0.1 + 0.2`, batas angka aman, ukuran byte UTF-8, dan perbandingan `includes` dengan `Set`
dijalankan dengan Node 22.

---

## Soal 1

CPU = koki, RAM = meja kerja, disk = gudang, proses = resep yang sedang dimasak.

## Soal 2

Tercetak `Total salah!`. `0.1 + 0.2` menghasilkan `0.30000000000000004`, karena 0.1 dan 0.2 tidak
bisa disimpan persis dalam biner.

Simpan harga sebagai bilangan bulat dalam rupiah: `const hargaKopi = 100; const hargaRoti = 200;`.
`100 + 200 === 300` selalu benar.

## Soal 3

- `"Budi Santo"`: 10 karakter × 1 byte = 10 byte. **Muat.**
- `"Renée"`: R, e, n, e = 4 byte, `é` = 2 byte, total 6 byte. **Muat.**
- `"😀😀😀"`: 3 × 4 byte = 12 byte. **Tidak muat**, walaupun hanya tiga "karakter".

## Soal 4

Variabel tinggal di memori proses. Deploy ulang menghentikan proses lama dan menjalankan proses baru
dengan memori kosong, sehingga `pengunjung` dimulai dari 0 lagi. (Kalau server berjalan di beberapa
proses, masing-masing bahkan punya hitungan sendiri.) Simpan di database atau penyimpanan bersama
seperti Redis.

## Soal 5

DNS → koneksi TCP/TLS → HTTP request → server menjalankan kode → HTTP response → browser menggambar
halaman (sambil mengunduh CSS, JS, dan gambar dengan request tambahan).

## Soal 6

a. **DNS**: nama domain tidak ditemukan (salah ketik, atau domain belum diatur).
b. **Koneksi**: tidak ada program yang mendengarkan port 3000. Server belum dijalankan, sudah crash,
   atau berjalan di port lain.
c. **Server/kode**: request sampai, tapi kode di server error. Lihat log server.
d. `localhost` berarti "komputer ini sendiri". Di HP temanmu, `localhost` adalah HP itu sendiri, bukan
   laptopmu.

## Soal 7

a. O(1) · b. O(n) · c. O(n²) · d. O(1)

## Soal 8

Pakai `Set` berisi NIM yang diblokir: `const diblokir = new Set(daftarNim);`, lalu
`diblokir.has(p.nim)` untuk setiap peminjaman. Setiap pengecekan O(1), sehingga totalnya sekitar
50.000 langkah. Dengan array dan `includes`, setiap pengecekan bisa memeriksa sampai 30.000 item,
sehingga totalnya bisa mencapai miliaran langkah. Dalam percobaan dengan data 20.000, bedanya sekitar
470 ms dibanding 6 ms.
