# Bab 3. Cascade, Spesifisitas, dan Pewarisan

> Prasyarat: [Bab 2](../bab-02-selector/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Sering terjadi: kamu menulis aturan, tapi tampilannya tidak berubah. Hampir selalu penyebabnya ada di bab
ini. Ada aturan lain yang **menang**.

Huruf C di CSS adalah *Cascading*: kalau beberapa aturan berebut mengatur property yang sama di elemen
yang sama, browser memilih satu pemenang dengan urutan pertimbangan yang tetap.

## 3.1 Urutan: yang terakhir menang

Kode: `contoh/01-urutan.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Urutan Aturan</title>
  <style>
    p {
      color: blue;
    }

    p {
      color: red;
    }
  </style>
</head>
<body>
  <p>Paragraf ini berwarna apa?</p>
</body>
</html>
```

### Hasilnya (dari percobaan)

Paragraf **merah**. Kedua aturan sama kuat (sama-sama selector elemen), jadi yang ditulis **paling
akhir** menang. Ini juga berlaku antar file: file CSS yang di-`link` belakangan menimpa yang lebih dulu.

Di DevTools → Styles, aturan `color: blue` terlihat **dicoret**: artinya aturan itu ditemukan, tapi kalah.

## 3.2 Spesifisitas: selector yang lebih spesifik menang

Kode: `contoh/02-spesifisitas.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Spesifisitas</title>
  <style>
    #info {
      color: green;
    }

    .catatan {
      color: orange;
    }

    p {
      color: blue;
    }
  </style>
</head>
<body>
  <p id="info" class="catatan">Paragraf dengan id dan class.</p>
  <p class="catatan">Paragraf dengan class saja.</p>
  <p>Paragraf biasa.</p>
  <p class="catatan" style="color: purple;">Paragraf dengan atribut style.</p>
</body>
</html>
```

### Penjelasan kode

Setiap selector punya "skor" yang ditulis sebagai tiga angka **(id, class, elemen)**. Dibandingkan dari
kiri: angka id yang lebih besar menang, kalau sama baru angka class, lalu elemen.

| Selector | Skor | Keterangan |
|---|---|---|
| `p` | (0, 0, 1) | satu elemen |
| `.catatan` | (0, 1, 0) | satu class. Atribut (`[type]`) dan pseudo-class (`:hover`) dihitung seperti class |
| `#info` | (1, 0, 0) | satu id |
| `article p.catatan` | (0, 1, 2) | satu class, dua elemen |
| atribut `style="..."` | mengalahkan semua selector | |

### Hasilnya (dari percobaan)

| Paragraf | Warna | Kenapa |
|---|---|---|
| id + class | hijau | `#info` (1,0,0) paling tinggi. Urutan tidak berpengaruh, walaupun `p` ditulis paling akhir. |
| class saja | oranye | `.catatan` (0,1,0) mengalahkan `p` (0,0,1) |
| biasa | biru | hanya `p` yang cocok |
| dengan `style` | ungu | inline mengalahkan semua selector |

**Urutan pertimbangan browser:** (1) `!important` → (2) inline → (3) spesifisitas → (4) urutan. Urutan baru
dipakai kalau spesifisitas sama.

### Tentang `!important`

`color: red !important;` memaksa deklarasi menang di atas hampir semuanya. Kedengarannya praktis, tapi
setelah satu `!important`, satu-satunya cara mengalahkannya adalah `!important` lain, dan CSS cepat menjadi
kacau. Jangan pakai untuk memperbaiki "aturanku kalah". Cari tahu kenapa kalah, lalu perbaiki selectornya.

## 3.3 Pewarisan (*inheritance*)

Kode: `contoh/03-pewarisan.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pewarisan</title>
  <style>
    article {
      color: #1d4ed8;            /* diwariskan ke semua isi */
      font-family: Georgia, serif; /* diwariskan */
      border: 2px solid #94a3b8;  /* TIDAK diwariskan */
      padding: 8px;               /* TIDAK diwariskan */
    }

    .biasa {
      border: inherit;            /* paksa ambil nilai dari induk */
      color: initial;             /* kembali ke nilai bawaan CSS */
    }
  </style>
</head>
<body>
  <article>
    <h2>Laskar Pelangi</h2>
    <p>Ditulis oleh <strong>Andrea Hirata</strong>.</p>
    <p class="biasa">Paragraf ini memakai <code>inherit</code> dan <code>initial</code>.</p>
  </article>
</body>
</html>
```

### Penjelasan kode

Sebagian property **diwariskan** dari induk ke semua keturunannya, sebagian tidak.

| Diwariskan (umumnya tentang **teks**) | Tidak diwariskan (umumnya tentang **kotak**) |
|---|---|
| `color`, `font-family`, `font-size`, `font-weight`, `line-height`, `text-align` | `border`, `padding`, `margin`, `width`, `height`, `background-color` |

| Nilai khusus | Arti |
|---|---|
| `inherit` | Ambil nilai dari induk, walaupun biasanya tidak diwariskan |
| `initial` | Kembali ke nilai bawaan CSS untuk property itu (untuk `color`: hitam) |

### Hasilnya (dari percobaan)

- Judul, paragraf, dan **teks tebal** "Andrea Hirata" semuanya biru dan memakai font Georgia, walaupun
  aturannya hanya ditulis untuk `article`.
- Hanya `article` yang punya garis. Paragraf biasa tidak.
- Paragraf `.biasa` punya garis sendiri (karena `inherit`) dan teksnya hitam (karena `initial`).

Karena pewarisan, cara umum mengatur font seluruh halaman cukup satu aturan: `body { font-family: ...; }`.

## Cara mencari "kenapa aturanku kalah"

1. Inspect elemennya.
2. Di Styles, cari property-nya. Kalau **dicoret**, lihat aturan di atasnya yang menang.
3. Di tab **Computed**, klik property-nya untuk melihat nilai akhir dan dari aturan mana asalnya.
4. Perbaiki dengan menyesuaikan selector atau urutan, bukan dengan `!important`.

## Kesalahan umum

- Memakai id untuk gaya, lalu kesulitan menimpanya dengan class.
- Menambah `!important` di mana-mana.
- Mengira `border` atau `background` ikut turun ke anak.
- Menaruh `<link>` file CSS sendiri **sebelum** file CSS lain (misalnya library), sehingga gayamu kalah
  karena urutan.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Ketik ulang `contoh/02-spesifisitas.html`. Sebelum dibuka, tulis di `latihan/jawaban.md` warna setiap paragraf beserta alasannya. Lalu buktikan.

**Selesai kalau:**
- [ ] Keempat tebakan benar, atau kamu bisa menjelaskan yang salah.

### Level 1: Hitung skor

Tidak ada kode, jawab di `latihan/jawaban.md`.

Tulis skor (id, class, elemen) untuk selector berikut di `latihan/jawaban.md`, lalu urutkan dari yang paling kuat:

```css
nav a
.menu a:hover
#utama .kartu p
ul li.aktif
[type="email"]
```

**Selesai kalau:**
- [ ] Skor dan urutan benar (cocokkan dengan kunci).

### Level 2: Siapa yang menang

File: [`latihan/02-siapa-menang.html`](latihan/02-siapa-menang.html)

File ini berisi CSS dan HTML yang sudah jadi. **Jangan dibuka dulu.** Tulis di `jawaban.md` warna akhir setiap item daftar, lalu buka dan buktikan dengan DevTools → Computed.

**Selesai kalau:**
- [ ] Kelima tebakan dibuktikan.
- [ ] Untuk setiap item, kamu bisa menunjuk aturan yang menang.

### Level 3: Perbaiki tanpa !important

File: [`latihan/03-tanpa-important.html`](latihan/03-tanpa-important.html)

Gaya di file ini "diperbaiki" dengan banyak `!important`. Hapus **semua** `!important`, lalu ubah selector atau urutan supaya tampilannya tetap sama: tombol utama biru, tombol bahaya merah, tombol di dalam `.kartu-nonaktif` abu-abu.

**Selesai kalau:**
- [ ] Tidak ada `!important` tersisa.
- [ ] Tampilan ketiga jenis tombol sama seperti sebelum diubah.

## Ringkasan

- Pemenang ditentukan berurutan: `!important` → inline → spesifisitas (id, class, elemen) → urutan.
- Property teks diwariskan, property kotak tidak. `inherit` dan `initial` untuk mengatur paksa.
- DevTools: deklarasi yang dicoret = kalah. Tab Computed = nilai akhir.

Berikutnya: [Bab 4. Warna, satuan, dan variabel](../bab-04-warna-satuan-variabel/materi.md)
