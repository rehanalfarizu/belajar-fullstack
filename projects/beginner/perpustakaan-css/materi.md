# Bab 14. Proyek: Menata Website Perpustakaan

> Prasyarat: Bab 1–13 dan proyek akhir Kelas HTML
> ([bab 14](../../../lessons/05-frontend/html/bab-14-aksesibilitas-proyek-akhir/materi.md)).

Di Kelas HTML kamu membuat website perpustakaan lima halaman tanpa tampilan. Sekarang website itu diberi
CSS sampai layak dipakai. Website yang sama akan terus tumbuh di kelas berikutnya: diberi interaksi di
JavaScript, lalu datanya diambil dari server buatanmu sendiri.

## Persiapan

1. Salin folder `kelas-html/bab-14-aksesibilitas-proyek-akhir/latihan/proyek-akhir/` ke
   [`latihan/`](latihan/) bab ini, lalu ganti namanya menjadi `perpustakaan/`.
2. Buat `latihan/perpustakaan/css/gaya.css` dan hubungkan ke **kelima** halaman dengan `<link>`.
   Perhatikan path dari `buku/laskar-pelangi.html`: `../css/gaya.css`.
3. Commit sebelum mulai, supaya kamu bisa melihat perbedaannya nanti.

## Kebutuhan

### Fondasi (bab 1–6)

- [ ] Satu file CSS eksternal untuk semua halaman, tanpa atribut `style` dan tanpa `<style>` di HTML.
- [ ] Baris pertama: `box-sizing: border-box` untuk semua elemen.
- [ ] Variabel di `:root` untuk semua warna, ukuran huruf, dan jarak. Tidak ada nilai warna di luar `:root`.
- [ ] Font sistem, ukuran isi 1rem, `line-height` 1.6, paragraf maksimal sekitar 65ch.
- [ ] Wadah utama di tengah dengan `max-width` dan padding samping.

### Tata letak (bab 7–11)

- [ ] Header dengan navbar flexbox: nama perpustakaan di kiri, menu di kanan (bab 8). Menu yang
  `aria-current="page"` terlihat berbeda.
- [ ] Katalog: tabel tetap tabel (data), tapi rapi: garis tipis, baris belang, judul kolom menempel saat
  digulir (bab 11). Di HP, tabel boleh digulir menyamping **di dalam** wadahnya sendiri, bukan seluruh halaman.
- [ ] Beranda: buku unggulan dalam grid `auto-fit` (bab 9).
- [ ] Detail buku: sampul dan informasi berdampingan di layar lebar, bertumpuk di HP.
- [ ] Footer selalu di dasar layar walaupun isi halaman pendek (bab 9, grid `auto 1fr auto`).

### Responsive dan aksesibilitas (bab 10, 12, 13)

- [ ] Mobile first, rapi di 375, 768, dan 1280. Tidak ada scroll menyamping di halaman.
- [ ] Form pinjam rapi (bab 13), error dengan `:user-invalid`.
- [ ] Semua tautan dan tombol punya keadaan hover dan fokus keyboard yang jelas.
- [ ] Kontras semua teks minimal 4.5 : 1.
- [ ] Transisi halus pada tombol dan tautan, dan `prefers-reduced-motion` dihormati.

## Bukti selesai

- [ ] Semua kebutuhan di atas tercentang.
- [ ] Lighthouse Accessibility 100 di kelima halaman.
- [ ] Screenshot setiap halaman di 375 dan 1280 disimpan di `latihan/perpustakaan/screenshot/`.
- [ ] Kamu bisa menunjuk satu baris CSS mana pun dan menjelaskan kenapa ada di sana.

Kunci untuk bab ini berupa contoh susunan file CSS dan rubrik: [kunci.md](kunci.md).

Berikutnya: [Bab 15. Proyek latihan](../../../lessons/05-frontend/css/bab-15-proyek-latihan/materi.md)
