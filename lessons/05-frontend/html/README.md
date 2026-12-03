# Kelas HTML

Satu-satunya jalur belajar HTML di repo ini. Kerjakan bab demi bab, dari atas ke bawah.

## Isi setiap bab

Setiap bab adalah satu folder, dan isinya selalu sama:

```
bab-09-tabel/
├── materi.md     1. baca ini: penjelasan, kode contoh, penjelasan kode baris demi baris
├── contoh/       2. kode contoh dari materi, buka dengan Live Server dan coba ubah-ubah
├── latihan/      3. kerjakan di sini: file soal yang sudah disiapkan, kamu tinggal menulis kodenya
└── kunci.md      4. buka terakhir, setelah latihan selesai
```

Di folder `latihan/`, setiap file `.html` sudah berisi soal di komentar paling atas dan baris
`<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode (tebakan, penjelasan) ditulis di
`latihan/jawaban.md`.

## Alur satu bab

1. Baca `materi.md` sampai bagian **Latihan**. Buka setiap kode contoh di `contoh/` dengan Live Server.
2. Kerjakan file di `latihan/` dari `00-pemanasan` sampai Level 3. Ketik sendiri, jangan salin-tempel.
3. Cek sendiri: centang **Selesai kalau** di `materi.md`, lalu jalankan dari folder repo:

   ```bash
   npx html-validate "lessons/05-frontend/html/bab-09-tabel/latihan/**/*.html"
   ```

   Tidak ada output berarti bersih.
4. Macet lebih dari 30 menit? Baca ulang materi, buka DevTools, cari di MDN, tulis pertanyaanmu di
   `latihan/jawaban.md`. Baru setelah itu buka `kunci.md`.
5. Kalau sempat membuka kunci: tutup, hapus kodemu, tulis ulang dari ingatan.
6. Commit, lalu tulis satu entri di [progress/workspace/JURNAL.md](../../../progress/workspace/JURNAL.md).

## Persiapan (sekali saja)

1. Pasang **Visual Studio Code** dan **Google Chrome**.
2. Di VS Code, pasang ekstensi **Live Server**.
3. Buka **folder repo** `belajar-fullstack` di VS Code (bukan folder babnya), supaya semua tautan
   bekerja.
4. Untuk membuka file HTML: klik kanan file → **Open with Live Server**.

## Daftar bab

| Bab | Isi |
|---|---|
| [01. Web dan HTML](bab-01-web-dan-html/materi.md) | Internet, web, browser, server; tag, elemen, atribut |
| [02. Kerangka dokumen](bab-02-kerangka-dokumen/materi.md) | `<!DOCTYPE>`, `html`, `head`, `body`, `meta`, `title`, nama file |
| [03. Heading, paragraf, spasi](bab-03-heading-paragraf-spasi/materi.md) | `h1`–`h6`, `p`, spasi, `br`, `hr`, komentar |
| [04. Format teks, entity, emoji](bab-04-format-teks-entity-emoji/materi.md) | `strong`, `em`, `sub`, `sup`, `&lt;`, `&amp;`, emoji |
| [05. Daftar](bab-05-daftar/materi.md) | `ul`, `ol`, `li`, list bersarang, `dl` |
| [06. Tautan](bab-06-tautan/materi.md) | `a`, URL absolut dan relatif, `../../../docs/frontend/`, bookmark |
| [07. Gambar](bab-07-gambar/materi.md) | `img`, `alt`, ukuran, `figure`, `picture`, favicon |
| [08. Video, audio, iframe](bab-08-video-audio-iframe/materi.md) | `video`, `audio`, `source`, `iframe` |
| [09. Tabel](bab-09-tabel/materi.md) | `table`, `th`, `td`, `thead`, `colspan`, `rowspan` |
| [10. Block, inline, div, span](bab-10-block-inline-div-span/materi.md) | Cara elemen ditata, `id`, `class`, `style` |
| [11. Elemen semantik](bab-11-semantik/materi.md) | `header`, `nav`, `main`, `article`, `section`, `footer` |
| [12. Form](bab-12-form/materi.md) | `form`, `label`, jenis `input`, radio, checkbox, validasi |
| [13. Head, SEO, viewport](bab-13-head-seo-viewport/materi.md) | `meta description`, Open Graph, viewport HP |
| [14. Aksesibilitas, proyek akhir](bab-14-aksesibilitas-proyek-akhir/materi.md) | Memperbaiki halaman, proyek 5 halaman |
| [15. Proyek latihan](bab-15-proyek-latihan/materi.md) | 10 halaman yang menggabungkan semua bab |
| [16. Proyek mandiri](../../../projects/beginner/html-mandiri/materi.md) | Website profil untuk usaha nyata di sekitarmu, tanpa kunci |

Bab 1–7 kira-kira satu minggu, bab 8–14 minggu berikutnya, bab 15–16 setelahnya. Setelah kelas ini:
[Kelas CSS](../css/README.md).
