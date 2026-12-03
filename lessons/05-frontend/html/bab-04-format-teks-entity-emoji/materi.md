# Bab 4. Format Teks, Entity, dan Emoji

> Prasyarat: [Bab 3](../bab-03-heading-paragraf-spasi/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

## 4.1 Format teks

Seperti tombol **B** dan *I* di Microsoft Word, HTML punya tag untuk memformat sebagian teks. Semua tag
ini **inline**: dipakai di dalam paragraf, tidak membuat baris baru.

Kode: `contoh/01-format-teks.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Format Teks</title>
</head>
<body>
  <p><strong>Penting:</strong> buku wajib dikembalikan sebelum tanggal jatuh tempo.</p>
  <p>Judul buku ditulis <em>miring</em>, misalnya <em>Laskar Pelangi</em>.</p>
  <p><b>Tebal tanpa makna khusus</b> dan <i>miring tanpa makna khusus</i>.</p>
  <p>Harga: <del>Rp100.000</del> <ins>Rp75.000</ins></p>
  <p><small>Syarat dan ketentuan berlaku.</small></p>
  <p>Rumus air: H<sub>2</sub>O. Luas persegi: s<sup>2</sup>.</p>
  <p>Kata kunci <mark>denda</mark> disorot.</p>
  <p>Jalankan perintah <code>npm install</code> di terminal.</p>
</body>
</html>
```

### Penjelasan kode

| Tag | Tampil sebagai | Artinya | Kapan dipakai |
|---|---|---|---|
| `<strong>` | **tebal** | Penting | Peringatan, kata kunci yang harus diperhatikan |
| `<em>` | *miring* | Penekanan | Kata yang diucapkan dengan tekanan, judul karya |
| `<b>` | **tebal** | Tanpa makna khusus | Hanya ingin tampil tebal |
| `<i>` | *miring* | Tanpa makna khusus | Istilah asing, nama ilmiah |
| `<del>` | ~~dicoret~~ | Dihapus | Harga lama, revisi |
| `<ins>` | garis bawah | Ditambahkan | Harga baru, revisi |
| `<small>` | huruf kecil | Catatan kecil | Syarat dan ketentuan, hak cipta |
| `<sub>` | H₂O | Subscript | Rumus kimia |
| `<sup>` | s² | Superscript | Pangkat, catatan kaki |
| `<mark>` | latar kuning | Disorot | Kata yang dicari |
| `<code>` | huruf monospace | Kode program | Nama perintah atau fungsi |

**`strong` atau `b`? `em` atau `i`?** Tampilannya sama, tapi artinya berbeda. `strong` dan `em` memberi
**makna** ("ini penting"), yang dibaca oleh pembaca layar dan mesin pencari. `b` dan `i` hanya tampilan.
Kalau ragu, pakai `strong` dan `em`.

## 4.2 Karakter khusus (entity)

Karakter `<` dan `>` dipakai untuk menulis tag. Lalu bagaimana menulis teks "tag `<p>`" di halaman?

Kode: `contoh/02-entity.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Entity</title>
</head>
<body>
  <!-- Ditulis langsung: browser mengira <p> adalah tag -->
  <p>Untuk paragraf, pakai tag <p> di HTML.</p>

  <!-- Ditulis dengan entity: tampil sebagai teks -->
  <p>Untuk paragraf, pakai tag &lt;p&gt; di HTML.</p>

  <p>Rp10.000 &amp; gratis ongkir</p>
  <p>&copy; 2026 Perpustakaan Kampus</p>
  <p>Jam&nbsp;08.00 tidak akan dipisah ke baris berbeda.</p>
  <p>&quot;Kutipan&quot; dan tanda kutip tunggal &#39;ini&#39;</p>
</body>
</html>
```

### Hasilnya

Hasil percobaan di browser, baris pertama **rusak**. Browser menganggap `<p>` di tengah kalimat adalah
tag paragraf baru, sehingga kalimat terpotong menjadi dua paragraf:

```
Untuk paragraf, pakai tag
di HTML.
```

Baris kedua yang memakai entity tampil benar: `Untuk paragraf, pakai tag <p> di HTML.`

### Penjelasan kode

**Entity** adalah cara menulis karakter khusus dengan kode, diawali `&` dan diakhiri `;`.

| Entity | Hasil | Dipakai untuk |
|---|---|---|
| `&lt;` | `<` | *less than* |
| `&gt;` | `>` | *greater than* |
| `&amp;` | `&` | tanda dan (karena `&` adalah awal entity) |
| `&quot;` | `"` | tanda kutip dua, terutama di dalam nilai atribut |
| `&#39;` | `'` | tanda kutip tunggal |
| `&copy;` | © | hak cipta |
| `&nbsp;` | spasi | spasi yang tidak boleh dipisah ke baris lain (*non-breaking space*) |

`Jam&nbsp;08.00` memastikan "Jam" dan "08.00" selalu di baris yang sama, walaupun layar sempit.
Jangan memakai `&nbsp;&nbsp;&nbsp;` untuk membuat jarak. Itu tugas CSS.

Daftar lengkap entity: [MDN: Entity](https://developer.mozilla.org/en-US/docs/Glossary/Character_reference).

## 4.3 Emoji

Kode: `contoh/03-emoji.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Emoji</title>
</head>
<body>
  <p>Ditulis langsung: 📚 Selamat membaca!</p>
  <p>Ditulis dengan kode: &#128218; Selamat membaca!</p>
  <p>Kode heksadesimal: &#x1F4DA; Selamat membaca!</p>
</body>
</html>
```

### Penjelasan kode

Emoji adalah karakter biasa dalam standar **Unicode**. Ada tiga cara menulisnya:

1. **Langsung** (`📚`): paling mudah, asal file disimpan dalam UTF-8 dan ada `<meta charset="UTF-8">`.
   Di Windows tekan `Win + .`, di Mac `Ctrl + Cmd + Spasi`.
2. **Kode desimal** (`&#128218;`): nomor Unicode emoji dalam angka biasa.
3. **Kode heksadesimal** (`&#x1F4DA;`): nomor yang sama dalam heksadesimal. Nomor ini biasanya tertulis
   di daftar emoji sebagai `U+1F4DA`.

Hasil percobaan: ketiga baris menampilkan 📚 yang sama.

## 4.4 Teks apa adanya: `pre`

```html
<pre>
function sapa(nama) {
    return "Halo, " + nama;
}
</pre>
```

`<pre>` (*preformatted*) menampilkan spasi dan enter **persis** seperti diketik, dengan huruf
monospace. Cocok untuk potongan kode atau teks ASCII. Ingat: `<` dan `>` di dalam `pre` tetap harus
ditulis dengan entity kalau isinya kode HTML.

## Kesalahan umum

- Menulis `<` atau `&` langsung di teks yang berisi contoh kode HTML.
- Memakai `<b>` untuk semua teks tebal, padahal maksudnya "penting" (`strong`).
- Memakai `&nbsp;` berulang-ulang untuk membuat jarak.
- Lupa titik koma di akhir entity (`&lt` tanpa `;`).

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode (tebakan, penjelasan) ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Buka `contoh/02-entity.html` di samping. Ketik ulang isinya di file ini **tanpa salin-tempel**. Setelah selesai, tutup contohnya, hapus isi `body`, lalu tulis ulang dari ingatan.

**Selesai kalau:**
- [x] Tampilan di browser sama dengan contoh.
- [x] Kamu bisa menjelaskan arti setiap tag yang kamu ketik.

### Level 1: Pengumuman diskon

File: [`latihan/01-diskon.html`](latihan/01-diskon.html)

Satu paragraf pengumuman: harga lama dicoret (`del`), harga baru (`ins`), "Hari ini saja" yang penting (`strong`), dan "Syarat dan ketentuan berlaku" (`small`). Di bawahnya: simbol © dan tahun dengan entity.

**Selesai kalau:**
- [x] Keempat tag dipakai sesuai artinya.
- [x] © ditulis dengan entity.

### Level 2: Catatan HTML

File: [`latihan/02-catatan-html.html`](latihan/02-catatan-html.html)

Jelaskan tiga tag (misalnya `p`, `a`, `img`). Nama tag ditulis di dalam `<code>` dan harus **tampil** dengan kurung siku. Contoh pemakaian setiap tag ditampilkan di dalam `<pre>` sebagai teks.

**Selesai kalau:**
- [x] Di browser terlihat teks `<p>`, `<a href="...">`, `<img src="..." alt="...">` apa adanya.
- [x] Tidak ada gambar atau tautan yang benar-benar muncul.

### Level 3: Kimia, matematika, dan emoji

File: [`latihan/03-rumus.html`](latihan/03-rumus.html)

Rumus air, karbon dioksida, dan glukosa (C₆H₁₂O₆) dengan `sub`; a² + b² = c² dengan `sup`; satu kalimat yang menyorot "fotosintesis" dengan `mark`; tiga emoji yang ditulis langsung, dengan kode desimal, dan dengan kode heksadesimal (cari kodenya sendiri).

**Selesai kalau:**
- [ ] Semua tampil benar.
- [ ] Kamu bisa menjelaskan kapan memakai entity.

## Ringkasan

- `strong`/`em` untuk makna, `b`/`i` untuk tampilan saja.
- `del`, `ins`, `small`, `sub`, `sup`, `mark`, `code` untuk format khusus.
- `<`, `>`, `&` di dalam teks ditulis sebagai `&lt;`, `&gt;`, `&amp;`.
- Emoji bisa ditulis langsung atau dengan kode Unicode. `pre` menampilkan teks apa adanya.

Berikutnya: [Bab 5. Daftar](../bab-05-daftar/materi.md)
