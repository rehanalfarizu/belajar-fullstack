# Soal Teori: Branch dan Merge

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Kenapa branch?

Jelaskan dengan contoh dari aplikasi nyata kenapa sebaiknya tidak commit langsung ke `main`.

## Soal 2: Perintah yang tepat

Tulis perintah untuk:

a. Membuat branch `fitur/kode-promo` dan langsung pindah ke sana.
b. Melihat kamu sedang di branch mana.
c. Menggabungkan `fitur/kode-promo` ke `main` (tulis semua perintah yang diperlukan).

## Soal 3: Berdiri di mana?

Kamu sedang di branch `fitur/kode-promo`, lalu menjalankan `git merge main`. Apa yang
terjadi? Apakah ini yang kamu inginkan kalau tujuannya memasukkan fitur ke `main`?

## Soal 4: Membaca konflik

```text
<p>Harga:
<<<<<<< HEAD
Rp15.000
=======
Rp17.500
>>>>>>> fix/harga-baru
</p>
```

a. Kamu sedang berdiri di branch apa (secara konsep)?
b. Versi mana yang berasal dari `fix/harga-baru`?
c. Kalau harga yang benar adalah Rp17.500, tulis isi akhir file ini.
d. Perintah apa yang dijalankan setelah file diperbaiki?

## Soal 5: Revert atau reset?

Pilih `revert` atau `reset` untuk setiap situasi, dan jelaskan:

a. Kamu baru commit 5 menit lalu, belum di-push, dan pesan commit-nya salah ketik.
b. Commit yang merusak halaman login sudah di-push kemarin, dan dua teman sudah menarik
   (*pull*) perubahan itu.
c. Kamu tidak yakin commit-nya sudah di-push atau belum.

## Soal 6: Bahaya `--hard`

Apa beda `git reset --soft HEAD~1` dan `git reset --hard HEAD~1`? Mana yang bisa membuat
pekerjaanmu hilang?

## Soal 7: Kenapa konflik terjadi?

Dua orang mengubah file `style.css` di branch masing-masing. Orang A mengubah baris 10,
orang B mengubah baris 50. Apakah akan terjadi konflik saat keduanya di-merge? Jelaskan.
