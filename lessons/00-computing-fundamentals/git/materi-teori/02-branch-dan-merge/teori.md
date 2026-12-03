# Branch dan Merge: Bekerja Tanpa Merusak yang Sudah Jalan

> Waktu baca: 20 menit. Prasyarat: [repository dan commit](../01-repository-dan-commit/teori.md).

## Kenapa ini penting

Bayangkan aplikasi kasir yang sudah dipakai toko setiap hari. Kamu diminta menambah fitur
kode promo. Kalau kamu mengubah kode utama langsung dan setengah jalan ternyata rusak,
toko tidak bisa berjualan.

**Branch** menyelesaikan masalah ini. Kamu bekerja di jalur terpisah. Kode utama (`main`)
tetap aman dan tetap jalan. Setelah fiturmu selesai dan dicek, baru digabungkan
(*merge*).

Di tempat kerja, hampir tidak ada yang commit langsung ke `main`. Setiap fitur atau
perbaikan dikerjakan di branch sendiri. Rencana belajarmu juga memakai aturan ini mulai
Minggu 16.

## Analogi: draf terpisah

Kamu menulis laporan bersama kelompok. Daripada semua orang mengetik langsung di file
final, masing-masing membuat salinan draf, mengerjakan bagiannya, lalu bagian yang sudah
rapi dimasukkan ke file final. Branch adalah draf itu, `main` adalah file final, dan merge
adalah memasukkan draf ke file final. Bedanya, Git melakukannya otomatis dan mencatat
semuanya.

## Membuat dan berpindah branch

```bash
git branch                   # lihat daftar branch, tanda * = branch aktif
git switch -c fitur/kontak   # buat branch baru dan pindah ke sana
git switch main              # kembali ke main
```

Nama branch biasanya diawali jenis pekerjaan: `fitur/kode-promo`, `fix/total-salah`,
`docs/readme`. Saat pindah branch, isi folder kerjamu ikut berubah menyesuaikan branch
itu. Ini normal: setiap branch punya versi filenya sendiri.

Sebelum pindah branch, commit dulu pekerjaanmu (atau setidaknya pastikan `git status`
bersih). Kalau tidak, Git akan menolak atau perubahanmu ikut terbawa ke branch lain.

## Menggabungkan (merge)

```bash
git switch main
git merge fitur/kontak
```

Baca perintah ini sebagai: "dari `main`, ambil semua commit di `fitur/kontak`". Kamu
selalu berdiri di branch **tujuan**, lalu memanggil branch yang mau digabungkan.

Ada dua kemungkinan hasil:

- **Fast-forward**: `main` tidak berubah sejak branch dibuat, jadi Git cukup "memajukan"
  `main` ke commit terakhir branch fitur. Tidak ada commit baru.
- **Merge commit**: `main` dan branch fitur sama-sama punya commit baru. Git membuat satu
  commit penggabung.

## Konflik: saat Git tidak bisa memutuskan

Konflik terjadi kalau dua branch mengubah **baris yang sama** dengan cara berbeda. Git
tidak tahu mana yang benar, jadi ia bertanya padamu.

Contoh nyata: di `main` email diganti ke alamat kampus, sementara di `fitur/kontak` email
ditulis dengan alamat lain. Saat merge:

```text
Auto-merging index.html
CONFLICT (content): Merge conflict in index.html
Automatic merge failed; fix conflicts and then commit the result.
```

Isi `index.html` sekarang:

```text
# Biodata
<<<<<<< HEAD
<p>Email: rina@kampus.ac.id</p>
=======
<p>Email: rina@contoh.id</p>
>>>>>>> fitur/kontak
```

Cara membacanya:

| Bagian | Artinya |
|---|---|
| `<<<<<<< HEAD` sampai `=======` | Versi di branch tempatmu berdiri (`main`) |
| `=======` sampai `>>>>>>> fitur/kontak` | Versi dari branch yang digabungkan |

Cara menyelesaikan:

1. Buka file, pilih isi yang benar (salah satu, gabungan keduanya, atau tulis baru).
2. **Hapus ketiga baris penanda** `<<<<<<<`, `=======`, `>>>>>>>`.
3. `git add index.html`, lalu `git commit`.

Kalau bingung dan ingin membatalkan merge: `git merge --abort`. Semuanya kembali seperti
sebelum merge.

Konflik itu normal, bukan tanda kamu melakukan kesalahan. Yang penting, jangan memilih
versi asal-asalan. Kalau perubahan itu milik orang lain, tanyakan dulu.

## Membatalkan commit: revert atau reset?

Bukti lulus Fase 1 termasuk "bisa membatalkan commit yang salah". Ada dua cara, dan
memilih yang salah bisa merepotkan satu tim.

| | `git revert <commit>` | `git reset` |
|---|---|---|
| Cara kerja | Membuat **commit baru** yang membalik isi commit lama | **Memindahkan** ujung branch ke commit sebelumnya |
| Riwayat | Tetap utuh, ada catatan pembatalan | Commit yang dibatalkan hilang dari riwayat branch |
| Aman setelah `push`? | **Ya** | **Tidak**: riwayat orang lain jadi berbeda dengan riwayatmu |
| Kapan dipakai | Commit sudah di-push atau dibagikan | Commit masih di laptopmu saja |

```bash
git revert HEAD               # batalkan commit terakhir dengan commit baru
git reset --soft HEAD~1       # batalkan commit terakhir, perubahan tetap ada di staging
git reset --hard HEAD~1       # batalkan dan BUANG perubahannya (hati-hati)
```

`HEAD` artinya "commit tempatmu berada sekarang", `HEAD~1` artinya "satu commit sebelumnya".

Aturan praktis untuk pemula: **kalau ragu, pakai `revert`**. Tidak ada yang hilang.

## Kesalahan umum

- **Mengerjakan semua di `main`.** Kalau rusak, tidak ada versi aman yang bisa dipakai.
- **Merge dari branch yang salah.** Selalu cek `git branch` dulu: kamu harus berdiri di
  branch tujuan.
- **Lupa menghapus penanda konflik.** File HTML tampil dengan `<<<<<<<` di halaman, atau
  file JavaScript gagal dijalankan.
- **`git reset --hard` di commit yang sudah di-push.** Riwayat teman setim jadi kacau.

## Ringkasan

- Branch = jalur kerja terpisah; `main` tetap aman.
- `git switch -c nama` untuk membuat, `git merge nama` dari branch tujuan untuk menggabungkan.
- Konflik = dua perubahan di baris yang sama. Pilih isinya, hapus penanda, `add`, `commit`.
- Sudah di-push → `revert`. Masih lokal → boleh `reset`. Ragu → `revert`.

## Lanjut

- Praktikum: [Git branching](../../../../../labs/fundamentals/git/02-git-branching/soal/01-git-branching.md).
- Topik berikutnya: [GitHub dan pull request](../03-github-dan-pull-request/teori.md).
