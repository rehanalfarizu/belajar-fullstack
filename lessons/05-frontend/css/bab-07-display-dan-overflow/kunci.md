# Kunci Bab 7. Display dan Overflow

[Kembali ke materi](materi.md)

## Level 1

```css
nav a {
  display: inline-block;
  padding: 8px 16px;
  margin-right: 4px;
  background-color: #1e3a8a;
  color: white;
  text-decoration: none;
}
```

## Level 2

```css
.komentar {
  max-height: 240px;
  overflow: auto;
  border: 1px solid #cbd5e1;
  padding: 8px;
}
```

`max-height` (bukan `height`): kotak boleh lebih pendek kalau isinya sedikit.

## Level 3

| No. | Penyebab | Perbaikan |
|---|---|---|
| 1 | `header` dengan `width: 1000px` | Hapus `width`. Elemen block sudah selebar induknya. |
| 2 | Gambar 800px tanpa batas lebar | `img { max-width: 100%; height: auto; }` |
| 3 | Kata (alamat surel) sangat panjang tanpa spasi tidak bisa dipatahkan | `p { overflow-wrap: anywhere; }` atau `overflow-wrap: break-word` |

```css
img {
  max-width: 100%;
  height: auto;
}

p {
  overflow-wrap: anywhere;
}
```

Atribut `style` di `header` juga dihapus. Aturan `img { max-width: 100%; height: auto; }` sebaiknya ada di
setiap proyek (bab 10).
