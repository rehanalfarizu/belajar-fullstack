# Kunci Bab 11. Position

[Kembali ke materi](materi.md)

## Level 1

```css
.catatan {
  position: relative;
  padding: 16px 48px 16px 16px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
}

.catatan .hapus {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 32px;
  height: 32px;
}
```

```html
<button type="button" class="hapus" aria-label="Hapus catatan">×</button>
```

## Level 2

```css
thead th {
  position: sticky;
  top: 0;
  background-color: #e2e8f0;   /* tanpa latar, isi tabel terlihat tembus di belakangnya */
}

.ke-atas {
  position: fixed;
  right: 16px;
  bottom: 16px;
}
```

## Level 3

```html
<nav>
  <ul class="menu">
    <li><a href="#">Beranda</a></li>
    <li class="punya-sub">
      <a href="#">Koleksi</a>
      <ul class="sub">
        <li><a href="#">Fiksi</a></li>
        <li><a href="#">Nonfiksi</a></li>
      </ul>
    </li>
  </ul>
</nav>
```

```css
.menu {
  display: flex;
  gap: 16px;
  list-style: none;
}

.punya-sub {
  position: relative;
}

.sub {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 160px;
  list-style: none;
  padding: 8px;
  background-color: white;
  border: 1px solid #cbd5e1;
}

.punya-sub:hover .sub,
.punya-sub:focus-within .sub {
  display: block;
}
```

- `top: 100%`: tepat di bawah item induknya.
- `:focus-within` aktif kalau elemen itu **atau salah satu isinya** sedang fokus. Saat Tab sampai ke
  "Koleksi", submenu muncul, dan tetap muncul saat Tab berpindah ke "Fiksi".
- Masalah di HP: tidak ada kursor, jadi tidak ada `:hover` yang sebenarnya. Sentuhan pertama biasanya
  langsung membuka tautan "Koleksi". Solusi yang benar memakai tombol dan JavaScript (Kelas JavaScript).
