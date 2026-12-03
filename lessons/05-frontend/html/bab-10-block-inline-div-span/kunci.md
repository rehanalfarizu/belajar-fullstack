# Kunci Bab 10. Block, Inline, Div, Span, Id, dan Class

[Kembali ke materi](materi.md)

## Level 1

| Elemen | Jenis |
|---|---|
| `h3` | Block |
| `em` | Inline |
| `li` | Block (lebih tepatnya *list-item*, tapi berperilaku seperti block) |
| `img` | Inline |
| `table` | Block (lebih tepatnya *table*, tapi selalu mulai di baris baru) |
| `a` | Inline |
| `ol` | Block |
| `code` | Inline |

Pembuktian: pakai CSS garis merah dari 10.1 dan tambahkan elemen-elemen ini di `<style>`
(`h3, em, li, img, table, a, ol, code { outline: 1px solid red; }`).

## Level 2

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kartu Buku</title>
  <style>
    .kartu { border: 1px solid #94a3b8; padding: 12px; margin-bottom: 8px; }
    .tersedia { color: green; }
    .habis { color: red; }
  </style>
</head>
<body>
  <div class="kartu">
    <h2>Laskar Pelangi</h2>
    <p>Andrea Hirata</p>
    <p>Status: <span class="status tersedia">Tersedia</span></p>
  </div>
  <div class="kartu">
    <h2>Bumi Manusia</h2>
    <p>Pramoedya Ananta Toer</p>
    <p>Status: <span class="status habis">Habis</span></p>
  </div>
  <div class="kartu">
    <h2>Negeri 5 Menara</h2>
    <p>Ahmad Fuadi</p>
    <p>Status: <span class="status habis">Habis</span></p>
  </div>
</body>
</html>
```

`class="status habis"` berarti elemen punya dua class: `status` dan `habis`. Class `status` belum diberi
gaya, tapi berguna nanti kalau semua status ingin dibuat tebal.

(Di bab 11 kamu akan melihat bahwa setiap kartu lebih tepat memakai `article`.)

## Level 3

| No. | Masalah | Perbaikan |
|---|---|---|
| 1 | Judul memakai `div` | `h1` |
| 2 | `class="Judul Besar"`: huruf besar, berdasarkan tampilan, dan spasi membuatnya dua class | Tidak perlu class, atau nama berdasarkan arti dengan huruf kecil |
| 3 | `div` di dalam `p` | Pisahkan: `p` untuk kalimat, daftar untuk buku |
| 4 | `id="buku"` dipakai dua kali | Id unik, atau pakai class |
| 5 | `p` di dalam `span` (block di dalam inline) | Cukup `p` |
| + | `style="color:red"` diulang tiga kali | Satu class `.telat` |

```html
<h1>Daftar Buku</h1>
<p>Buku terbaru:</p>
<ul>
  <li class="buku">Laskar Pelangi</li>
  <li class="buku">Bumi Manusia</li>
</ul>
<p>Semua buku bisa dipinjam.</p>
<p class="telat">Telat</p>
```

Dengan CSS: `.telat { color: red; }`.

Yang terlihat di DevTools untuk kode asli: browser menutup `<p>` **sebelum** `<div>` pertama. Kalimat
"Buku terbaru:" menjadi paragraf sendiri, dua `div` berada di luar paragraf, dan `</p>` di akhir dianggap
paragraf kosong baru (`<p></p>`). Struktur di DevTools berbeda dengan yang kamu tulis.
