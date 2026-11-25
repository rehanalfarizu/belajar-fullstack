# Soal Teori: Form dan Input

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Data yang terkirim

```html
<form action="/daftar" method="get">
  <label for="nama">Nama</label>
  <input id="nama" name="nama" type="text" />

  <label for="kota">Kota</label>
  <input id="kota" type="text" />

  <button type="submit">Kirim</button>
</form>
```

Pengguna mengisi Nama "Rina" dan Kota "Jogja", lalu menekan Kirim.

a. Ke URL mana browser pergi? Tulis lengkap dengan datanya.
b. Data kota ikut terkirim atau tidak? Kenapa?

## Soal 2: GET atau POST?

Pilih `get` atau `post`, dan jelaskan:

a. Form login
b. Kolom pencarian produk
c. Form pembayaran
d. Filter daftar lowongan berdasarkan kota

## Soal 3: Label

Kenapa `placeholder="Masukkan email"` tidak bisa menggantikan `<label>`? Berikan dua alasan.

## Soal 4: Radio yang rusak

```html
<input type="radio" id="l" name="kelamin_l" value="L" />
<label for="l">Laki-laki</label>
<input type="radio" id="p" name="kelamin_p" value="P" />
<label for="p">Perempuan</label>
```

Apa masalahnya saat dipakai pengguna? Bagaimana memperbaikinya?

## Soal 5: Tombol misterius

Di form pendaftaran ada tombol "Tambah nomor HP lain" yang ditulis
`<button>Tambah nomor HP lain</button>`. Setiap diklik, halaman memuat ulang dan isian
hilang. Kenapa? Perbaiki.

## Soal 6: Pilih tipe input

Tentukan `type` yang paling tepat:

a. Tanggal lahir
b. Nomor HP
c. Jumlah tiket (1 sampai 10)
d. Foto KTM
e. Kata sandi

## Soal 7: Validasi

Seorang teman berkata: "Form pendaftaranku sudah aman, semua kolom sudah `required` dan
email pakai `type="email"`." Apakah dia benar? Jelaskan apa yang masih harus dilakukan.

## Soal 8: Tulis form

Tulis HTML form untuk memesan kopi dengan isian:

- Nama pemesan (wajib, minimal 2 huruf)
- Jenis kopi: dropdown Americano / Kopi susu / Latte
- Ukuran: radio Kecil / Besar
- Tambahan: checkbox Gula aren / Extra shot
- Catatan (teks panjang)
- Tombol Pesan

Semua isian harus punya label yang terhubung dengan benar.
