# Soal Teori: Repository dan Commit

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Tiga tempat

Gambar tiga tempat di Git (folder kerja, staging area, repository) beserta perintah yang
memindahkan perubahan dari satu tempat ke tempat berikutnya.

## Soal 2: Membaca `git status --short`

```text
 M index.html
M  style.css
?? catatan.txt
```

Jelaskan status setiap file. Kalau sekarang kamu menjalankan `git commit -m "..."`, file
mana yang ikut tersimpan?

## Soal 3: Urutkan

Kamu baru membuat folder `portfolio` berisi `index.html`. Urutkan perintah berikut supaya
file itu tersimpan sebagai commit pertama:

- A. `git commit -m "feat: halaman portfolio awal"`
- B. `git init`
- C. `git add index.html`
- D. `git status`

## Soal 4: Pesan commit

Nilai setiap pesan commit: baik atau buruk? Perbaiki yang buruk.

a. `update`
b. `fix: tombol kirim tidak bisa diklik di HP`
c. `tugas minggu 2 semua`
d. `feat: tambah navbar responsif`
e. `revisi`

## Soal 5: Apa yang tidak boleh masuk Git?

Dari daftar ini, mana yang harus ditulis di `.gitignore`? Jelaskan alasannya.

`index.html`, `node_modules/`, `.env`, `package.json`, `README.md`, `.DS_Store`

## Soal 6: Membatalkan perubahan

Jelaskan bedanya:

a. `git restore index.html`
b. `git restore --staged index.html`

Mana yang membuat perubahanmu hilang?

## Soal 7: Satu commit, satu cerita

Hari ini kamu: (1) menambah form kontak di `kontak.html`, (2) memperbaiki salah ketik di
`README.md`, dan (3) mengganti warna tombol di `style.css` yang tidak berhubungan dengan
form. Usulkan pembagian commit-nya, lengkap dengan perintah `git add` dan pesan commit.

## Soal 8: Kasus nyata

Teman satu kelompokmu tidak sengaja meng-commit file `.env` berisi password database lalu
mem-push-nya ke GitHub publik. Dia bilang, "Santai, nanti commit-nya kuhapus." Apakah itu
cukup? Apa yang seharusnya dilakukan?
