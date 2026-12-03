# GitHub dan Pull Request: Bekerja Bersama Orang Lain

> Waktu baca: 20 menit. Prasyarat: [branch dan merge](../02-branch-dan-merge/teori.md).

## Kenapa ini penting

Git mencatat riwayat di laptopmu. **GitHub** adalah tempat menyimpan salinan repo itu di
internet, supaya bisa dibagikan, dicadangkan, dan dikerjakan bersama.

Di dunia kerja, cara tim memasukkan kode adalah **pull request** (PR): kamu mengusulkan
perubahan dari branch-mu, orang lain membacanya (*code review*), memberi komentar, lalu
menggabungkannya. Kalau kamu sudah terbiasa dengan alur ini sebelum magang, kamu
langsung bisa ikut bekerja di hari pertama.

GitHub juga etalasemu. Pewawancara bisa membuka profilmu dan melihat proyek, README, dan
riwayat commit.

## Git dan GitHub itu berbeda

| | Git | GitHub |
|---|---|---|
| Apa | Program pencatat riwayat | Layanan web untuk menyimpan repo Git |
| Di mana | Laptopmu | Internet |
| Butuh internet? | Tidak | Ya |
| Contoh lain sejenis | | GitLab, Bitbucket |

Repo di GitHub disebut **remote**. Nama default-nya `origin`.

## Perintah yang menghubungkan laptop dan GitHub

```bash
git clone https://github.com/USERNAME/nama-repo.git  # salin repo dari GitHub ke laptop
git remote -v                     # lihat alamat remote
git push -u origin main           # kirim commit ke GitHub (pertama kali)
git push                          # kirim commit berikutnya
git pull                          # ambil commit terbaru dari GitHub
```

Bayangkan GitHub sebagai lemari bersama di ruang kelompok:

- `push` = menaruh pekerjaanmu ke lemari.
- `pull` = mengambil pekerjaan terbaru dari lemari.
- `clone` = memotret isi lemari untuk pertama kali, lengkap dengan seluruh riwayatnya.

Kebiasaan penting: **`git pull` sebelum mulai bekerja**, supaya kamu bekerja di atas versi
terbaru, bukan versi kemarin.

Kalau `git push` ditolak dengan pesan berisi `rejected` dan `fetch first`, artinya di
GitHub ada commit yang belum kamu miliki. Jalankan `git pull` dulu, selesaikan konflik
kalau ada, lalu push lagi. Jangan langsung memakai `git push --force`.

## Fork: salinan repo milik orang lain

Kalau kamu tidak punya izin menulis ke repo orang lain (misalnya proyek open source), kamu
membuat **fork**: salinan repo itu di akunmu sendiri. Kamu bekerja di fork, lalu
mengusulkan perubahan ke repo asli lewat pull request.

GitHub tidak mengizinkan mem-fork repo milikmu sendiri ke akun yang sama. Karena itu
praktikum menyediakan dua jalur: berdua dengan teman (fork sungguhan), atau sendirian
(PR dari branch ke `main` di repo yang sama).

## Alur pull request

```text
1. git switch -c fitur/kontak        buat branch
2. ...edit, add, commit...           kerjakan fiturnya
3. git push -u origin fitur/kontak   kirim branch ke GitHub
4. Buka GitHub → "Compare & pull request"
5. Tulis judul dan deskripsi PR
6. Reviewer membaca, memberi komentar
7. Perbaiki di branch yang sama → commit → push (PR otomatis ikut terbarui)
8. Disetujui → Merge → hapus branch
9. git switch main && git pull       ambil hasil merge ke laptop
```

### Deskripsi PR yang baik

```markdown
## Apa yang berubah
Menambah form kontak di halaman portfolio (nama, email, pesan).

## Kenapa
Pengunjung belum punya cara menghubungi selain lewat email manual.

## Cara mengecek
1. Buka index.html, scroll ke bagian Kontak.
2. Kosongkan email lalu klik Kirim → muncul pesan wajib diisi.

## Catatan
Form belum terhubung ke backend; itu PR berikutnya.
```

Reviewer harus bisa paham tanpa bertanya. Kalau deskripsimu tidak bisa ditulis dengan
jelas, mungkin PR-nya terlalu besar dan perlu dipecah.

### Code review: memberi dan menerima

Saat memberi review:

- Komentari **kodenya**, bukan orangnya. "Fungsi ini bisa dipecah jadi dua" lebih baik
  daripada "kamu nulisnya berantakan".
- Bertanya lebih baik daripada memerintah: "Apa yang terjadi kalau `items` kosong?"
- Bedakan yang wajib dan yang hanya saran.

Saat menerima review:

- Komentar bukan serangan pribadi. Reviewer membantu menemukan masalah sebelum pengguna
  menemukannya.
- Balas setiap komentar: sudah diperbaiki, atau jelaskan kenapa tidak.

## README: halaman depan repo

GitHub menampilkan `README.md` di halaman depan repo. Untuk proyek portofolio, README yang
baik berisi:

1. Satu kalimat: aplikasi ini apa dan untuk siapa.
2. Screenshot dan link demo (*live*).
3. Teknologi yang dipakai.
4. Cara menjalankan di laptop (langkah demi langkah).
5. Keputusan teknis penting dan alasannya.

Pewawancara sering hanya membuka README. Kalau README-nya kosong, proyekmu dianggap belum
selesai.

## Kesalahan umum

- **Lupa `git pull` sebelum bekerja**, lalu push ditolak dan bingung.
- **`git push --force`** untuk "membereskan" penolakan. Commit orang lain bisa hilang.
- **PR raksasa** berisi lima fitur sekaligus. Sulit di-review, sering ditolak.
- **Deskripsi PR kosong** atau hanya "update".
- **Repo portofolio tanpa README.**

## Ringkasan

- Git di laptop, GitHub di internet. `push` mengirim, `pull` mengambil, `clone` menyalin.
- Selalu `git pull` sebelum mulai kerja. Push ditolak → pull dulu, bukan force.
- Fork = salinan repo orang lain di akunmu.
- Pull request = usulan perubahan dari branch, dibaca orang lain sebelum di-merge.
- README adalah halaman depan proyekmu bagi pewawancara.

## Lanjut

- Praktikum: [GitHub collaboration](../../../../../labs/fundamentals/git/03-github-collaboration/soal/01-github-collaboration.md).
- Tutorial alur kerja tim: [Git collaboration workflow](../../../../../docs/computer-science/tutorial/02-git-collaboration-workflow.md).
