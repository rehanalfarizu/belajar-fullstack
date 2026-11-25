# Kunci Bab 9. Grid

[Kembali ke materi](materi.md)

## Level 1

```css
.galeri {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.galeri > :first-child {
  grid-column: span 2;
  grid-row: span 2;
}
```

## Level 2

```css
.dashboard {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  gap: 16px;
  min-height: 100vh;
}

.dashboard > header { grid-area: header; }
.dashboard > aside { grid-area: sidebar; }
.dashboard > main { grid-area: main; }
.dashboard > footer { grid-area: footer; }

.statistik {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
```

Kartu statistik adalah grid kecil **di dalam** `main`. Grid boleh bersarang seperti flexbox.

## Level 3

```css
.katalog {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}

.kartu {
  display: flex;
  flex-direction: column;
}

.kartu .status {
  margin-top: auto;
}
```

Semua kartu dalam satu baris grid otomatis sama tinggi (bawaan `align-items: stretch`), dan `margin-top:
auto` mendorong status ke dasar. Jumlah kolom kira-kira 1 di 375, 3 di 768, 5 di 1280, bergantung margin
`body` dan `gap`.
