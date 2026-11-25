# Kunci Bab 10. Responsive

[Kembali ke materi](materi.md)

## Level 1

```css
.profil {
  text-align: center;
  padding: 16px;
}

.profil img {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
}

@media (min-width: 600px) {
  .profil {
    display: flex;
    gap: 24px;
    align-items: center;
    text-align: left;
  }
}
```

`object-fit: cover` memotong foto supaya mengisi kotak tanpa gepeng (seperti "crop").

## Level 2

```css
.navbar {
  padding: 12px 16px;
  background-color: #1e3a8a;
}

.menu {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
  list-style: none;
  margin: 8px 0 0;
  padding: 0;
}

.menu a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: white;
  text-decoration: none;
}

@media (min-width: 768px) {
  .navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .menu {
    margin: 0;
  }
}
```

## Level 3

Masalah yang biasanya ditemukan:

1. `body { width: 1100px }`: scroll menyamping di HP. Ganti `max-width: 1100px` dan padding samping.
2. `font-size: 13px` untuk isi: terlalu kecil. Pakai `1rem`.
3. `h1` 64px: memakan satu layar HP dan kata panjang terpotong. Pakai `clamp(1.75rem, 6vw, 3rem)`.
4. Tautan nav 11px dengan padding 2px: target sentuh sangat kecil.
5. `img { width: 500px }`: lebih lebar dari layar HP. Pakai `max-width: 100%; height: auto`.
6. Tiga kolom `float` 33% di HP: teks sempit sekali. Di HP satu kolom, mulai 768px tiga kolom dengan grid.

```css
*, *::before, *::after { box-sizing: border-box; }

body {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 16px;
  font-size: 1rem;
  line-height: 1.6;
}

h1 { font-size: clamp(1.75rem, 6vw, 3rem); }

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

nav a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 8px;
}

img {
  max-width: 100%;
  height: auto;
}

.kolom-kolom {
  display: grid;
  gap: 16px;
}

@media (min-width: 768px) {
  .kolom-kolom {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

Tiga `.kolom` dibungkus satu `div class="kolom-kolom"`, dan `float` dihapus.
