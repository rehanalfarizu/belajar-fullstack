# Kunci Jawaban: Repository dan Commit

---

## Soal 1

```text
Folder kerja ──git add──► Staging area ──git commit──► Repository
     ▲                                                    │
     └──────────── git restore (ambil versi lama) ────────┘
```

Panah balik tidak wajib, tapi bagus kalau kamu ingat bahwa versi lama bisa diambil lagi.

## Soal 2

- `index.html` (` M`, M di kolom kanan): berubah, **belum** di-`add`.
- `style.css` (`M `, M di kolom kiri): berubah, **sudah** di-`add`.
- `catatan.txt` (`??`): file baru yang belum pernah dicatat Git.

Kalau langsung commit, hanya **`style.css`** yang ikut. Commit hanya menyimpan isi staging
area.

## Soal 3

**B → D → C → D → A**, atau minimal **B → C → A**. `git status` boleh (dan sebaiknya)
diselipkan di mana saja.

## Soal 4

a. Buruk. Contoh perbaikan: `feat: tambah foto profil di halaman biodata`.
b. Baik: jenisnya jelas, masalahnya jelas.
c. Buruk: bukan satu cerita, dan tidak menjelaskan apa yang berubah. Pecah jadi beberapa
   commit sesuai pekerjaannya.
d. Baik.
e. Buruk. Revisi apa? Contoh: `fix: perbaiki urutan heading di halaman artikel`.

## Soal 5

Masuk `.gitignore`:

- `node_modules/`: ukurannya besar, bisa dibuat ulang dengan `npm install` dari
  `package.json`.
- `.env`: berisi rahasia (password, kunci API).
- `.DS_Store`: file sistem macOS yang tidak ada hubungannya dengan proyek.

Tetap masuk Git: `index.html`, `package.json` (daftar dependensi, wajib agar orang lain
bisa `npm install`), dan `README.md`.

## Soal 6

a. `git restore index.html` **membuang** perubahan yang belum di-`add`, sehingga file
   kembali seperti di commit terakhir. Perubahan hilang.
b. `git restore --staged index.html` hanya **mengeluarkan** file dari staging area.
   Perubahan di file tetap ada, hanya tidak ikut commit berikutnya.

Yang membuat perubahan hilang: **a**.

## Soal 7

```bash
git add kontak.html
git commit -m "feat: tambah form kontak"

git add README.md
git commit -m "docs: perbaiki salah ketik di README"

git add style.css
git commit -m "feat: ganti warna tombol utama"
```

Jenis commit ketiga bisa diperdebatkan: `feat` karena tampilan berubah untuk pengguna, atau
`fix` kalau warna lama memang dianggap salah. Yang penting tiga perubahan yang tidak
berhubungan masuk ke tiga commit berbeda.

## Soal 8

**Tidak cukup.** Riwayat Git lama tetap bisa dibaca dan mungkin sudah di-*clone* atau
dipindai bot yang mencari password di GitHub. Langkah yang benar:

1. **Ganti password database dan semua kunci di file itu sekarang juga.** Anggap yang
   lama sudah bocor.
2. Tambahkan `.env` ke `.gitignore`, lalu hapus dari repo dengan
   `git rm --cached .env` dan commit.
3. Simpan contoh tanpa nilai rahasia di `.env.example` supaya anggota tim tahu variabel
   apa saja yang dibutuhkan.

Langkah 1 yang paling penting. Menghapus jejak di riwayat tanpa mengganti password tidak
melindungi apa pun.
