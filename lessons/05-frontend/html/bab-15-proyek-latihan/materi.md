# Bab 15. Proyek Latihan

> Prasyarat: [Bab 14](../bab-14-aksesibilitas-proyek-akhir/materi.md). Bab ini tidak punya materi baru.
> Isinya 10 soal yang lebih panjang, masing-masing menggabungkan beberapa bab sekaligus.

Bab 1–14 melatih satu konsep per soal. Di pekerjaan nyata, satu halaman memakai semuanya bersamaan:
heading, daftar, tabel, form, semantik, dan aksesibilitas. Bab ini melatih itu.

## Isi folder

```
bab-15-proyek-latihan/
├── materi.md      ← kamu di sini: daftar soal dan cara mengerjakan
├── soal/          1. baca soalnya (satu file per soal)
├── latihan/       2. kerjakan di sini: file starter berisi TODO(human) yang kamu isi
├── kunci.md       3. penjelasan jawaban per bagian soal, buka setelah mencoba
└── kunci-kode/    4. contoh halaman jadi, untuk dibandingkan di akhir
```

## Daftar soal

Kerjakan berurutan. Soal belakang memakai konsep dari soal depan. Total sekitar 9–13 jam, jangan dipaksa
selesai sehari.

| No | Soal | File yang kamu isi | Memakai bab | Waktu |
|---|---|---|---|---|
| 01 | [Biodata diri](soal/01-form-diri.md) | [`latihan/01-form-diri.html`](latihan/01-form-diri.html) | 2, 3, 5 | 20–30 menit |
| 02 | [Artikel blog semantik](soal/02-artikel-blog.md) | [`latihan/02-artikel-blog.html`](latihan/02-artikel-blog.html) | 7, 11 | 45–60 menit |
| 03 | [Tabel jadwal](soal/03-tabel-jadwal.md) | [`latihan/03-tabel-jadwal.html`](latihan/03-tabel-jadwal.html) | 9 | 45–60 menit |
| 04 | [Form pendaftaran](soal/04-form-pendaftaran.md) | [`latihan/04-form-pendaftaran.html`](latihan/04-form-pendaftaran.html) | 12 | 60–90 menit |
| 05 | [Portfolio dan multimedia](soal/05-halaman-portfolio.md) | [`latihan/05-halaman-portfolio.html`](latihan/05-halaman-portfolio.html) | 7, 8, 11 | 60–90 menit |
| 06 | [Layout artikel dua kolom](soal/06-layout-artikel.md) | [`latihan/06-layout-artikel.html`](latihan/06-layout-artikel.html) | 10, 11 | 60–90 menit |
| 07 | [Navigasi dan jenis tautan](soal/07-navigasi-dropdown.md) | [`latihan/07-navigasi-dropdown.html`](latihan/07-navigasi-dropdown.html) | 6, 11 | 45–60 menit |
| 08 | [SEO dan aksesibilitas](soal/08-seo-accessibility.md) | [`latihan/08-seo-accessibility.html`](latihan/08-seo-accessibility.html) | 13, 14 | 60–90 menit |
| 09 | [Form lanjutan dan validasi](soal/09-form-lanjutan.md) | [`latihan/09-form-lanjutan.html`](latihan/09-form-lanjutan.html) | 12 | 60–90 menit |
| 10 | [Document flow: block dan inline](soal/10-document-flow.md) | [`latihan/10-document-flow.html`](latihan/10-document-flow.html) | 10 | 60–90 menit |

## Cara mengerjakan satu soal

1. **Baca soal sampai habis**, termasuk bagian "Verifikasi Akhir". Kamu harus tahu targetnya sebelum
   mulai.
2. **Tutup soalnya.** Di jurnal, tulis dari ingatan tag apa saja yang dibutuhkan dan urutannya (garis
   besar, bukan kode).
3. **Kerjakan** file di `latihan/`. Cari setiap `TODO(human)` dan isi dengan kodemu. Ketik sendiri.
4. **Cek sendiri**: centang "Verifikasi Akhir" di soal satu per satu, lalu dari folder repo jalankan

   ```bash
   npx html-validate lessons/05-frontend/html/bab-15-proyek-latihan/latihan/01-form-diri.html
   ```

   Tidak ada output berarti bersih.
5. **Baru bandingkan** dengan `kunci.md` dan file yang sama di `kunci-kode/`. Tanyakan: kenapa kunci
   memilih tag itu? Apakah pilihanku juga benar? Jawabanmu boleh berbeda, asal bisa kamu jelaskan.

## Kalau macet

Naik ke tingkat berikutnya hanya kalau tingkat sebelumnya sudah dicoba 10–15 menit.

1. **Baca ulang** bagian "Penjelasan" di soal dan bab yang terkait (lihat kolom "Memakai bab"). Kecilkan
   masalahnya: buat file kosong berisi hanya bagian yang membingungkan sampai tampil benar.
2. **Lihat apa yang dibaca browser**: klik kanan → Inspect → Elements. Kalau strukturnya berbeda dari
   kodemu, biasanya ada tag yang lupa ditutup. Untuk form, buka panel Accessibility dan cek apakah input
   punya "Name".
3. **Dokumentasi resmi**: [MDN HTML Elements](https://developer.mozilla.org/id/docs/Web/HTML/Element),
   bagian "Attributes" dan "Examples".
4. **Tulis pertanyaannya** di [progress/workspace/JURNAL.md](../../../../progress/workspace/JURNAL.md): apa yang kamu
   harapkan, apa yang terjadi, dan dua hal yang sudah dicoba. Baru setelah itu buka `kunci.md`.

## Siap lanjut ke CSS?

Centang dengan jujur. "Bisa" artinya bisa tanpa melihat kunci dan tanpa bertanya ke AI.

**Pemahaman**

- [ ] Aku bisa menjelaskan kerangka dokumen HTML dan fungsi setiap bagiannya
- [ ] Aku paham kenapa hanya satu `h1` dan heading tidak boleh melompat
- [ ] Aku bisa menjelaskan beda `article` dan `section` dengan contoh sendiri
- [ ] Aku tahu kapan tabel boleh dipakai (data) dan kapan tidak (tata letak)
- [ ] Aku paham kenapa `label` harus terhubung ke input lewat `for` dan `id`
- [ ] Aku bisa menjelaskan beda elemen block dan inline
- [ ] Aku paham kenapa validasi di browser tidak cukup dan server tetap harus memeriksa

**Kemampuan**

- [ ] Aku bisa menulis halaman HTML lengkap dari file kosong
- [ ] Aku bisa membuat tabel dengan `thead`, `tbody`, `tfoot`, `colspan`, dan `rowspan` yang benar
- [ ] Aku bisa membuat form lengkap dengan radio, checkbox, `select`, `textarea`, dan validasi
- [ ] Aku bisa memasang gambar dengan `alt` yang bermakna, video, audio, dan `iframe`
- [ ] Aku bisa menambahkan meta tag SEO, Open Graph, dan menguji halaman dengan keyboard
- [ ] Aku bisa menjalankan `npx html-validate` dan memperbaiki error-nya sendiri

Kalau semua sudah tercentang, lanjut ke [Bab 16. Proyek mandiri](../../../../projects/beginner/html-mandiri/materi.md), lalu
[Kelas CSS](../../css/README.md).

Kembali ke [daftar bab](../README.md).
