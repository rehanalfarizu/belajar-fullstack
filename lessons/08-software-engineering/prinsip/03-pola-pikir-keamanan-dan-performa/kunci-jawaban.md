# Kunci Jawaban: Pola Pikir Keamanan dan Performa

`git check-ignore` dan `AbortSignal.timeout` di teori sudah dicoba dengan Git dan Node 22.

---

## Soal 1

Contoh jawaban:

a. Asset: ruang penyimpanan server (bisa dipenuhi file besar), data pribadi di foto, dan reputasi
   situs (gambar tidak pantas), serta server itu sendiri (file berbahaya yang dijalankan).
b. Aktor: pengguna iseng yang mengunggah file raksasa atau bukan gambar, akun yang dicuri, bot.
c. Batasnya saat file sampai di server. Periksa di sana: ukuran maksimal, jenis file yang benar-benar
   gambar (bukan hanya dari nama file), nama file baru buatan server, dan simpan di lokasi yang tidak
   bisa dijalankan sebagai kode.

## Soal 2

a. **Bisa.** Pengguna bisa mengirim body apa pun dengan curl atau DevTools.
b. **Bisa.** Cookie bisa diubah atau dikirim manual. Karena itu cookie session ditandatangani atau
   dienkripsi oleh server.
c. **Tidak**, selama query-nya aman. Data dari database milikmu dipercaya (walaupun isinya mungkin
   berasal dari pengguna, jadi tetap di-escape saat ditampilkan).
d. **Bisa.** Siapa pun bisa mengganti angka di URL. Periksa kepemilikannya.
e. **Bisa.** `localStorage` ada di browser pengguna. Role harus diperiksa di server.

## Soal 3

a. Data bukan kode (SQL injection) · b. Hak seminimal mungkin · c. Gagal dengan aman ·
d. Periksa kepemilikan (IDOR)

## Soal 4

1. **Ganti `JWT_SECRET` dengan nilai baru di server.** Paling penting dan paling dulu. Rahasia
   lama sudah dianggap bocor. Dengan rahasia itu, siapa pun bisa membuat token palsu. Menghapus file
   tidak menghapusnya dari riwayat Git atau dari salinan yang mungkin sudah diambil orang.
2. Periksa rahasia lain di file yang sama (password database, kunci API) dan ganti juga.
3. Tambahkan `.env` ke `.gitignore`.
4. Hapus `.env` dari repo dan commit (`git rm --cached .env`).

## Soal 5

Jangan mengubah apa pun berdasarkan tebakan. Perbedaan `for` dan `while` hampir pasti bukan
penyebabnya.

1. Ukur: buka tab Network (dengan throttling) dan Lighthouse, lihat log waktu endpoint katalog.
2. Temukan bagian terlambat. Penyebab yang umum: gambar besar, data tanpa paginasi, query tanpa
   index, N+1, atau perulangan bersarang di data besar.
3. Perbaiki satu hal.
4. Ukur lagi dan bandingkan.

## Soal 6

Pasang **timeout** pada request ke layanan ongkos kirim (misalnya `AbortSignal.timeout(5000)`),
dan tangani kegagalannya. Pengguna sebaiknya melihat pesan yang jelas seperti "Ongkos kirim belum
bisa dihitung, coba lagi", dengan tombol coba lagi, bukan tombol yang berputar tanpa akhir. Pastikan
pesanan tidak tersimpan setengah jadi.

## Soal 7

Contoh:

1. **Panjang teks maksimal** (misalnya 1.000 karakter): mencegah database dan halaman dipenuhi teks
   raksasa.
2. **Rentang nilai bintang** (1–5, bilangan bulat): mencegah data tidak masuk akal (bintang 999).
3. **Batas jumlah request** (rate limit, misalnya 5 ulasan per menit per pengguna): mencegah spam
   dari bot.

Lainnya: satu ulasan per anggota per buku (aturan unik di database), dan hanya anggota yang pernah
meminjam buku itu yang boleh mengulas (otorisasi).
