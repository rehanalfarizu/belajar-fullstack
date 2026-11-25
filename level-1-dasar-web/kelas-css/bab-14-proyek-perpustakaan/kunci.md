# Kunci Bab 14. Proyek Perpustakaan

[Kembali ke materi](materi.md)

Tidak ada website jadi, karena HTML-nya milikmu. Yang ada: susunan file CSS yang disarankan dan rubrik.

## Susunan `gaya.css` yang disarankan

Urutkan dari yang paling umum ke yang paling khusus. Dengan begitu cascade (bab 3) bekerja untukmu.

```css
/* 1. Variabel */
:root {
  --warna-utama: #1d4ed8;
  --warna-teks: #1e293b;
  --warna-latar: #ffffff;
  --jarak: 1rem;
  --lebar-maks: 1100px;
}

/* 2. Reset kecil */
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; }
img { max-width: 100%; height: auto; }
input, button, select, textarea { font: inherit; }

/* 3. Dasar: body, heading, tautan */
body {
  font-family: system-ui, sans-serif;
  line-height: 1.6;
  color: var(--warna-teks);
  background-color: var(--warna-latar);
  min-height: 100vh;
  display: grid;
  grid-template-rows: auto 1fr auto;
}

a:focus-visible,
button:focus-visible {
  outline: 3px solid #f59e0b;
  outline-offset: 2px;
}

/* 4. Tata letak: wadah, header, footer */
.wadah {
  max-width: var(--lebar-maks);
  margin: 0 auto;
  padding: 0 var(--jarak);
}

/* 5. Komponen: navbar, kartu, tabel, form, tombol */

/* 6. Media query di akhir, atau di bawah setiap komponennya */
```

Kalau `body` dijadikan grid dengan tiga baris, `header`, `main`, dan `footer` harus anak langsung `body`.

## Tabel di HP

```css
.tabel-gulir {
  overflow-x: auto;   /* hanya wadah tabel yang bergulir, bukan halaman */
}
```

```html
<div class="tabel-gulir">
  <table>...</table>
</div>
```

## Rubrik

| Aspek | 0 | 1 | 2 |
|---|---|---|---|
| Satu file CSS, tanpa inline | ada `style` di HTML | sebagian | semua di `gaya.css` |
| Variabel | tidak ada | sebagian warna | semua warna, ukuran, jarak |
| Responsive | rusak di HP | ada scroll menyamping | rapi di 375/768/1280 |
| Navbar dan halaman aktif | tidak ada | ada tapi tidak responsif | rapi dan `aria-current` terlihat |
| Katalog | tabel polos | rapi tanpa sticky/gulir | rapi, sticky, gulir di wadah |
| Fokus dan kontras | fokus hilang | sebagian | semua lolos |
| Kerapian CSS | acak | sebagian berurutan | urutan jelas, komentar seperlunya |

Lulus: minimal 11 dari 14.
