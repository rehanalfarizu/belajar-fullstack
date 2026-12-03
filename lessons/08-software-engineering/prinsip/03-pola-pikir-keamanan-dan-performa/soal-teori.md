# Soal Teori: Pola Pikir Keamanan dan Performa

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Asset, aktor, batas

Untuk fitur "anggota mengunggah foto profil", sebutkan:

a. Dua asset yang perlu dilindungi.
b. Dua aktor yang mungkin menyalahgunakan.
c. Di mana batas kepercayaannya, dan apa yang harus diperiksa di sana.

## Soal 2: Bisa dipalsukan?

Mana yang bisa dipalsukan oleh pengguna? Jelaskan.

a. Isi body `POST /api/pesanan`.
b. Header `Cookie`.
c. Hasil query yang kamu jalankan sendiri ke database.
d. Id di URL `/api/pesanan/15`.
e. Nilai `role` yang disimpan di `localStorage`.

## Soal 3: Prinsip mana?

a. Query `SELECT * FROM buku WHERE judul = '` + input + `'`.
b. Akun database aplikasi punya hak menghapus semua tabel.
c. Pesan error menampilkan stack trace ke pengguna.
d. Anggota A bisa membuka `/pesanan/16` milik anggota B.

## Soal 4: Rahasia bocor

Kamu sadar `JWT_SECRET` ter-push ke GitHub publik dua minggu lalu. Urutkan langkah yang tepat dan
jelaskan mana yang paling penting:

- Hapus `.env` dari repo dan commit.
- Ganti `JWT_SECRET` dengan nilai baru di server.
- Tambahkan `.env` ke `.gitignore`.
- Periksa apakah ada rahasia lain di file yang sama.

## Soal 5: Optimasi

Temanmu ingin mengganti semua `for` menjadi `while` "karena lebih cepat", sebab halaman katalog
terasa lambat. Apa saranmu? Tulis langkah-langkahnya.

## Soal 6: Timeout

Halaman checkout memanggil layanan ongkos kirim pihak ketiga. Kadang layanan itu tidak menjawab sama
sekali, dan tombol "Bayar" berputar selamanya. Apa perbaikannya, dan apa yang sebaiknya dilihat
pengguna?

## Soal 7: Batas

Sebutkan tiga batas yang sebaiknya dipasang pada endpoint `POST /api/ulasan` (menulis ulasan buku),
dan apa yang dicegah setiap batas.
