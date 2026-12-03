# Repository dan Commit: Menyimpan Riwayat Kerja

> Waktu baca: 20 menit. Buka terminal di sebelahnya dan ketik setiap perintah.

## Kenapa ini penting

Pernah punya file `skripsi-final.docx`, `skripsi-final-revisi.docx`, lalu
`skripsi-final-revisi-BENERAN.docx`? Git menyelesaikan masalah itu untuk kode. Kamu cukup
punya satu folder, dan Git mencatat **setiap versi**, siapa yang mengubah, kapan, dan
kenapa.

Untuk mencari kerja, Git penting karena tiga alasan:

1. Hampir semua tim software memakainya. Hari pertama magang kamu akan diminta
   meng-*clone* repo dan membuat *branch*.
2. Riwayat commit di GitHub adalah **bukti** bahwa kamu belajar konsisten. Pewawancara
   bisa melihatnya.
3. Kalau kode rusak, kamu bisa kembali ke versi yang terakhir jalan.

## Analogi: titik simpan di game

Saat main game, kamu menyimpan progres sebelum melawan bos. Kalau kalah, kamu kembali ke
titik simpan itu, bukan mulai dari awal. **Commit** adalah titik simpan untuk kode.
Bedanya, setiap titik simpan punya catatan: "tambah halaman biodata", "perbaiki warna
tombol". Kumpulan titik simpan beserta catatannya disebut **riwayat** (*history*), dan
folder yang riwayatnya dicatat Git disebut **repository** (repo).

## Tiga tempat yang perlu kamu bayangkan

Git membedakan tiga tempat. Ini bagian yang paling sering membingungkan, jadi baca pelan.

```text
 Folder kerja            Staging area              Repository
 (file yang kamu edit)   (yang akan disimpan)      (riwayat commit)

   index.html   ──git add──►   index.html   ──git commit──►   commit #1, #2, ...
```

1. **Folder kerja**: file yang sedang kamu edit di VS Code.
2. **Staging area**: "keranjang" berisi perubahan yang **akan** dimasukkan ke commit
   berikutnya. Dipilih dengan `git add`.
3. **Repository**: riwayat commit yang sudah tersimpan, ada di folder tersembunyi `.git`.

Kenapa ada staging area? Supaya kamu bisa memilih. Misalnya kamu mengubah tiga file, tapi
hanya dua yang berhubungan dengan fitur kontak. Masukkan dua itu saja ke satu commit,
yang ketiga ke commit lain. Setiap commit jadi punya satu cerita.

## Alur dasar

```bash
git init                  # sekali saja: mulai mencatat folder ini
git status                # lihat apa yang berubah (pakai sesering mungkin)
git add index.html        # masukkan file ke staging area
git commit -m "feat: tambah halaman biodata"
git log --oneline         # lihat riwayat
```

Contoh output `git status --short` setelah membuat file baru:

```text
?? index.html
```

| Kode | Artinya |
|---|---|
| `??` | File baru, belum pernah dicatat Git |
| `A` | File baru, sudah masuk staging area |
| `M` (kolom kanan) | File berubah, belum di-`add` |
| `M` (kolom kiri) | File berubah, sudah di-`add` |

Kebiasaan paling penting: **jalankan `git status` sebelum dan sesudah setiap perintah
lain**. Hampir semua kebingungan dengan Git hilang kalau kamu rajin melihat statusnya.

## Melihat perubahan dan membatalkannya

```bash
git diff                     # apa yang berubah, belum di-add
git diff --staged            # apa yang sudah di-add, belum di-commit
git restore index.html       # buang perubahan yang belum di-add (hati-hati: hilang)
git restore --staged index.html  # keluarkan dari staging, perubahan tetap ada
```

Biasakan membaca `git diff` sebelum commit. Ini kebiasaan yang sama dengan *code review*
di tempat kerja: membaca perubahan sebelum menyimpannya.

## Pesan commit yang baik

Format yang dipakai di repo ini: `jenis: ringkasan`.

| Jenis | Dipakai untuk | Contoh |
|---|---|---|
| `feat` | Fitur baru | `feat: tambah form pendaftaran` |
| `fix` | Memperbaiki bug | `fix: total belanja tidak menghitung barang pertama` |
| `docs` | Dokumentasi | `docs: tambah cara menjalankan di README` |
| `refactor` | Merapikan tanpa mengubah perilaku | `refactor: pecah fungsi hitungStruk` |
| `test` | Menambah atau mengubah tes | `test: tambah tes diskon member` |
| `chore` | Hal teknis lain | `chore: tambah .gitignore` |

Pesan yang buruk: `update`, `fix`, `asdf`, `revisi lagi`. Enam bulan lagi, pesan seperti
itu tidak berguna, untukmu maupun untuk pewawancara yang membaca riwayatmu.

**Ukuran commit**: satu commit, satu cerita. Lebih baik lima commit kecil dalam sehari
daripada satu commit raksasa di hari Minggu berjudul "tugas minggu ini".

## File yang tidak boleh masuk Git

Buat file `.gitignore` di folder utama, isinya daftar yang diabaikan Git:

```text
node_modules/
.env
.DS_Store
dist/
```

- `node_modules/` ukurannya besar dan bisa dibuat ulang dengan `npm install`.
- `.env` berisi password database dan kunci rahasia. **Sekali masuk GitHub publik,
  anggap sudah bocor**, walaupun commit-nya dihapus belakangan, karena riwayat lama
  tetap bisa dibaca.

## Kesalahan umum

- **Tidak pernah menjalankan `git status`**, lalu bingung kenapa file tidak ikut ter-commit.
- **`git add .` tanpa melihat** apa saja yang ikut, termasuk `.env` atau file sampah.
- **Commit seminggu sekali.** Riwayatnya tidak bercerita, dan kalau rusak, kembalinya
  terlalu jauh.
- **Panik saat muncul pesan aneh.** Baca pesannya. Git hampir selalu memberi tahu perintah
  apa yang harus dijalankan berikutnya.

## Ringkasan

- Repository = folder yang riwayatnya dicatat Git. Commit = titik simpan dengan catatan.
- Tiga tempat: folder kerja → (`git add`) → staging → (`git commit`) → repository.
- `git status` sesering mungkin, `git diff` sebelum commit.
- Pesan commit `jenis: ringkasan`, satu commit satu cerita.
- `.gitignore` untuk `node_modules` dan `.env`.

## Lanjut

- Praktikum: [Git dasar](../../../../../labs/fundamentals/git/01-git-dasar/soal/01-git-dasar.md).
- Topik berikutnya: [Branch dan merge](../02-branch-dan-merge/teori.md).
