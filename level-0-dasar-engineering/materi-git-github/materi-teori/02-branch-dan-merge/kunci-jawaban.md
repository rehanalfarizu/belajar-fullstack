# Kunci Jawaban: Branch dan Merge

---

## Soal 1

Contoh jawaban:

> Aplikasi kasir dipakai toko setiap hari dari kode di `main`. Kalau fitur kode promo
> dikerjakan langsung di `main` lalu setengah jadi atau rusak, toko tidak bisa berjualan.
> Dengan branch, fitur dikerjakan terpisah, `main` tetap jalan, dan fitur baru masuk
> hanya setelah selesai dan dicek.

## Soal 2

```bash
# a
git switch -c fitur/kode-promo

# b
git branch          # atau git status (baris pertama: "On branch ...")

# c
git switch main
git merge fitur/kode-promo
```

Bagus kalau kamu juga menambahkan `git status` sebelum `switch`, untuk memastikan tidak
ada perubahan yang belum di-commit.

## Soal 3

Isi `main` masuk ke `fitur/kode-promo`. Branch fiturmu jadi ikut terbaru, tapi `main`
**tidak** berubah sama sekali.

Kalau tujuannya memasukkan fitur ke `main`, ini terbalik: pindah dulu ke `main`, baru
`git merge fitur/kode-promo`. Catatan: menarik `main` ke branch fitur seperti di soal ini
tetap berguna dalam kerja tim, yaitu supaya branch fiturmu ikut perubahan terbaru sebelum
dibuatkan pull request.

## Soal 4

a. Branch tujuan merge, yaitu branch yang aktif saat `git merge` dijalankan (ditandai
   `HEAD`). Biasanya `main`.
b. `Rp17.500`.
c.

```html
<p>Harga:
Rp17.500
</p>
```

Ketiga baris penanda harus hilang.

d. `git add <nama-file>` lalu `git commit`.

## Soal 5

a. **reset** (misalnya `git reset --soft HEAD~1`, lalu commit lagi dengan pesan yang
   benar). Commit belum dibagikan, jadi aman diubah. Alternatif yang lebih sederhana:
   `git commit --amend`.
b. **revert**. Commit sudah dimiliki orang lain. `reset` akan membuat riwayatmu berbeda
   dengan riwayat mereka, dan push berikutnya bermasalah.
c. **revert**. Kalau ragu, pilih cara yang tidak menghapus riwayat.

## Soal 6

- `--soft`: commit dibatalkan, tapi **semua perubahannya tetap ada** di staging area.
  Kamu bisa langsung commit ulang.
- `--hard`: commit dibatalkan **dan perubahannya dibuang** dari folder kerja.

Yang bisa membuat pekerjaan hilang: **`--hard`**.

## Soal 7

**Tidak.** Git hanya bingung kalau baris yang **sama** (atau berdekatan) diubah dengan
cara berbeda. Perubahan di baris 10 dan 50 bisa digabungkan otomatis.

Tapi tidak ada konflik bukan berarti hasilnya pasti benar. Misalnya A mengganti nama class
`.tombol` jadi `.btn` di baris 10, sementara B menambahkan aturan untuk `.tombol` di baris
50. Git menggabungkan keduanya tanpa protes, padahal aturan B tidak lagi dipakai. Karena
itu hasil merge tetap harus dijalankan dan dicek.
