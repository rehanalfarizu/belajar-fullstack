# Responsive dan Grid: Satu Halaman untuk Semua Ukuran Layar

> Waktu baca: 25 menit. Di Chrome DevTools, tekan `Ctrl` + `Shift` + `M` untuk mode
> perangkat, lalu ubah lebarnya sambil membaca.

## Kenapa ini penting

Sebagian besar orang Indonesia membuka web lewat HP. Halaman yang bagus di laptop tapi
harus dicubit-perbesar di HP akan ditinggalkan. Pewawancara juga sering membuka
portfolio-mu langsung dari HP.

*Responsive design* artinya **satu** halaman HTML yang tampilannya menyesuaikan lebar
layar, bukan membuat versi HP dan versi desktop terpisah.

## Langkah nol: meta viewport

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

Tanpa baris ini, browser HP berpura-pura layarnya selebar laptop, lalu mengecilkan seluruh
halaman. Semua CSS responsive tidak akan bekerja. Baris ini selalu ada di `<head>`.

## Media query: aturan bersyarat

```css
/* berlaku di semua ukuran */
.kartu {
  padding: 12px;
}

/* hanya berlaku kalau lebar layar minimal 768px */
@media (min-width: 768px) {
  .kartu {
    padding: 24px;
  }
}
```

Baca `@media (min-width: 768px)` sebagai "kalau layarnya **setidaknya** 768px".

### Mobile first: mulai dari layar kecil

Ada dua cara menulis:

- **Mobile first**: gaya dasar untuk HP, lalu ditambah dengan `min-width` untuk layar lebih
  besar.
- **Desktop first**: gaya dasar untuk laptop, lalu dikoreksi dengan `max-width` untuk layar
  kecil.

Pakai **mobile first**. Tata letak HP biasanya lebih sederhana (satu kolom), jadi gaya
dasarnya pendek, dan layar besar hanya **menambah** kolom. Desktop first sebaliknya:
kamu harus membatalkan banyak hal untuk HP.

### Breakpoint

*Breakpoint* adalah lebar layar tempat tata letak berubah. Yang umum dipakai:

| Nama | `min-width` | Kira-kira |
|---|---|---|
| sm | 640px | HP besar dalam posisi mendatar |
| md | 768px | Tablet |
| lg | 1024px | Laptop |
| xl | 1280px | Monitor lebar |

Jangan terpaku pada angka ini. Aturan yang lebih baik: perlebar layar pelan-pelan, dan
pasang breakpoint **di titik tampilannya mulai terlihat buruk**.

## CSS Grid: tata letak baris dan kolom

Grid mengatur dua arah sekaligus. Kamu menentukan kolomnya di wadah, dan isinya otomatis
mengisi sel.

```css
.galeri {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
```

- `1fr` = satu bagian dari sisa ruang (*fraction*). `repeat(3, 1fr)` = tiga kolom sama lebar.
- `gap` = jarak antar-sel, baris maupun kolom.

### Kolom yang menyesuaikan sendiri, tanpa media query

```css
.galeri {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
}
```

Baca dari dalam: "setiap kolom minimal 250px, maksimal satu bagian dari sisa ruang; buat
sebanyak yang muat". Di HP muat satu kolom, di tablet dua, di laptop tiga atau empat.
Satu baris CSS ini sering menggantikan beberapa media query.

### Tata letak halaman dengan Grid

```css
.halaman {
  display: grid;
  grid-template-columns: 1fr;               /* HP: satu kolom */
  gap: 24px;
}

@media (min-width: 1024px) {
  .halaman {
    grid-template-columns: 250px 1fr;       /* laptop: sidebar + isi */
  }
}
```

## Gambar dan teks yang ikut menyesuaikan

```css
img {
  max-width: 100%;
  height: auto;
}
```

Gambar tidak akan pernah lebih lebar dari wadahnya, dan proporsinya terjaga.

Untuk teks, pakai `rem` untuk ukuran huruf, dan batasi lebar baris supaya enak dibaca di
layar lebar:

```css
.artikel {
  max-width: 70ch; /* kira-kira 70 karakter per baris */
  margin: 0 auto;  /* posisikan di tengah */
}
```

## Menu hamburger, gambaran besarnya

Pola navbar responsive:

1. **HP**: menu disembunyikan, tampil tombol ☰.
2. Tombol ditekan → JavaScript menambah class (misalnya `.terbuka`) → CSS menampilkan menu.
3. **Laptop** (`@media (min-width: 768px)`): tombol ☰ disembunyikan, menu tampil berjejer
   dengan Flexbox.

Bagian JavaScript-nya dipelajari di Fase 2. Bagian CSS-nya hanya `display: none` dan
`display: flex` di breakpoint yang berbeda.

## Kesalahan umum

- **Lupa meta viewport.** Semua media query terasa "tidak jalan" di HP.
- **Desktop first**, lalu menumpuk koreksi `max-width` untuk HP.
- **Lebar tetap dalam `px`** seperti `width: 1200px` di wadah utama. Di HP muncul geser
  ke samping. Pakai `max-width`.
- **Hanya mengecek di dua ukuran.** Geser lebar layar pelan-pelan dari 320px sampai 1440px.
- **Gambar tanpa `max-width: 100%`** yang keluar dari layar HP.

## Ringkasan

- Meta viewport wajib.
- Mobile first: gaya dasar untuk HP, `@media (min-width: ...)` untuk layar lebih besar.
- Pasang breakpoint di titik tampilan mulai rusak.
- Grid untuk dua arah: `grid-template-columns`, `fr`, `gap`.
- `repeat(auto-fit, minmax(250px, 1fr))` untuk kolom yang menyesuaikan sendiri.
- `img { max-width: 100%; height: auto; }`.

## Lanjut

- Praktikum: [grid system](../../../materi-praktikum/02-latihan-css/soal/05-grid-system.md)
  dan [responsive design](../../../materi-praktikum/02-latihan-css/soal/06-responsive-design.md).
- Topik berikutnya: [Positioning](../04-positioning/teori.md).
