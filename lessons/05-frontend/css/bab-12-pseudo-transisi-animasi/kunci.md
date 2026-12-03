# Kunci Bab 12. Pseudo-class, Transisi, dan Animasi

[Kembali ke materi](materi.md)

## Level 1

```css
tbody tr:nth-child(even) {
  background-color: #f1f5f9;
}

tbody tr:hover {
  background-color: #dbeafe;
}

td a {
  text-decoration: none;
}

td a:hover,
td a:focus-visible {
  text-decoration: underline;
}

td a:focus-visible {
  outline: 3px solid #f59e0b;
  outline-offset: 2px;
}
```

Aturan hover ditulis **setelah** aturan belang, karena spesifisitasnya sama (0,1,2) dan yang terakhir
menang (bab 3).

## Level 2

```css
.tombol {
  padding: 10px 20px;
  border: 2px solid transparent;
  border-radius: 8px;
  font: inherit;
  transition: background-color 150ms ease, border-color 150ms ease;
}

.tombol:focus-visible {
  outline: 3px solid #f59e0b;
  outline-offset: 2px;
}

.tombol:active:not(:disabled) {
  transform: translateY(1px);
}

.tombol:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.tombol-utama { background-color: #1d4ed8; color: white; }
.tombol-utama:hover:not(:disabled) { background-color: #1e3a8a; }

.tombol-kedua { background-color: white; color: #1d4ed8; border-color: #1d4ed8; }
.tombol-kedua:hover:not(:disabled) { background-color: #eff6ff; }

.tombol-bahaya { background-color: #dc2626; color: white; }
.tombol-bahaya:hover:not(:disabled) { background-color: #991b1b; }
```

`:not(:disabled)` mencegah tombol nonaktif ikut berubah saat di-hover atau ditekan.

## Level 3

```css
.skeleton {
  background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
  background-size: 200% 100%;
  animation: kilau 1.5s ease-in-out infinite;
  border-radius: 4px;
}

.skeleton-gambar { height: 160px; }
.skeleton-judul { height: 20px; width: 70%; margin-top: 12px; }
.skeleton-baris { height: 14px; margin-top: 8px; }

@keyframes kilau {
  from { background-position: 200% 0; }
  to { background-position: -200% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .skeleton {
    animation: none;
  }
}
```

Kerangka pemuatan juga perlu memberi tahu pembaca layar: bungkus dengan `role="status"` dan
`aria-label="Memuat data buku"`, karena kotak abu-abu tidak berarti apa-apa bagi mereka.
