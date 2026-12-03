# Kunci Jawaban: Problem Solving dan Debugging

---

## Soal 1

Urutan: **C → E → B → D → A → F**.

Munculkan bug dulu (C), baca petunjuk (E), persempit (B), tulis dugaan (D), perbaiki satu
hal (A), cegah terulang (F). Urutan E dan B boleh tertukar kalau tidak ada pesan error.

## Soal 2

a. Output: **`708090`** (teks, bukan angka).

| Putaran | `v` | `total` |
|---|---|---|
| awal | | 0 |
| 1 | 70 | 70 (angka) |
| 2 | "80" | "7080" (angka + teks = teks digabung) |
| 3 | 90 | "708090" (teks + angka = teks digabung) |

Sekali saja ada teks masuk, semua penjumlahan berikutnya berubah jadi penggabungan teks.

b. Dari input form HTML, parameter URL (`?nilai=80`), file CSV, atau JSON yang ditulis
   dengan tanda kutip. Semua itu datang sebagai teks.

c. Ubah ke angka sebelum dijumlahkan:

```javascript
for (const v of nilai) {
  total += Number(v);
}
```

Lebih baik lagi: ubah ke angka **sekali** saat data diterima (misalnya saat membaca
form), bukan di setiap tempat yang menghitung.

## Soal 3

**Teman B** memperbaiki penyebab: datanya dibenarkan, dan kalau suatu saat datanya
salah lagi, error yang jelas langsung muncul.

- **Teman A** menutupi gejala. `NaN` hilang, tapi diskon jadi 0, jadi pelanggan member
  diam-diam tidak dapat diskon. Lebih berbahaya karena tidak ada yang sadar.
- **Teman C** lebih buruk lagi: semua error di dalamnya ditelan tanpa jejak. Bug lain
  yang muncul nanti juga ikut tersembunyi.

## Soal 4

a. Di **baris 1–40**, karena nilainya sudah salah di baris 40.
b. Di sekitar **baris 20**.
c. 80 → 40 → 20 → 10 → 5: sekitar **4 kali** membelah dua.

## Soal 5

1 → **C**, 2 → **A**, 3 → **B**, 4 → **D**.

## Soal 6

Contoh jawaban:

> Dugaan pertama yang terpikir sering salah, tapi kalau hanya punya satu dugaan, kita
> cenderung terus mengubah kode untuk membuktikannya. Dengan dua dugaan, kita terpaksa
> mencari cara mengujinya, sehingga yang dipakai adalah bukti, bukan keyakinan.

## Soal 7

Contoh:

```text
Yang ingin dicapai : menampilkan daftar produk dari API di halaman React
Yang diharapkan    : 5 kartu produk tampil
Yang terjadi       : halaman kosong, tidak ada error di console
Yang sudah dicoba  : 1) URL fetch benar, dicek di tab Network status 200
                     2) console.log(data) setelah fetch menampilkan array 5 produk
Pertanyaan         : data sudah sampai, tapi tidak tampil. Bagian mana yang harus
                     aku cek antara menerima data dan menampilkannya?
```

Petunjuk untuk kasus ini (dibahas di Fase 4): kemungkinan data tidak disimpan ke state
dengan `setProduk(data)`, atau `map` di JSX tidak memakai `return`. Pertanyaan yang baik
sudah mempersempit masalah ke "antara menerima dan menampilkan".

## Soal 8

Contoh jawaban:

- **Pahami.** Input: tanggal lahir. Output: umur dalam tahun (bilangan bulat). Aturan:
  umur bertambah saat **tanggal ulang tahun tahun ini sudah lewat**, bukan saat ganti
  tahun. Kasus tepi:
  - Ulang tahunnya hari ini.
  - Ulang tahunnya besok (umur belum bertambah).
  - Lahir 29 Februari.
  - Tanggal lahir di masa depan (input salah).
  - Format tanggal tidak valid.
- **Rencanakan.**

```text
umur = tahun sekarang - tahun lahir
kalau (bulan sekarang < bulan lahir) atau
      (bulan sama dan tanggal sekarang < tanggal lahir):
    umur = umur - 1
kembalikan umur
```

- **Jalankan.** Tulis fungsinya, jalankan dengan satu contoh dulu, lalu tambah contoh.
- **Periksa.** Uji semua kasus tepi di atas. Tanyakan: perlu menolak tanggal di masa depan?

Banyak orang hanya menulis `tahun sekarang - tahun lahir`. Hasilnya salah selama
berbulan-bulan sebelum ulang tahun. Itulah kenapa langkah "pahami" ada di urutan pertama.
