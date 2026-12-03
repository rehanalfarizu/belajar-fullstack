# Kunci Bab 5. Teks dan Font

[Kembali ke materi](materi.md)

## Level 1

```css
body {
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: #1e293b;
}

article {
  max-width: 65ch;
}

h1 {
  font-size: 2rem;
  line-height: 1.2;
}

.pembuka {
  font-size: 1.25rem;
}

blockquote {
  font-style: italic;
  color: #475569;
}
```

`max-width` cukup dipasang di `article`. Semua paragraf di dalamnya ikut terbatas.

## Level 2

```css
:root {
  --teks-kecil: 0.875rem;
  --teks: 1rem;
  --teks-besar: 1.25rem;
  --judul-3: 1.5rem;
  --judul-2: 2rem;
  --judul-1: 2.5rem;
}

h1 { font-size: var(--judul-1); }
h2 { font-size: var(--judul-2); }
h3 { font-size: var(--judul-3); }
p { font-size: var(--teks); }
small { font-size: var(--teks-kecil); }
```

Semua ikut membesar karena `rem` dihitung dari ukuran huruf `html`, dan ukuran itu mengikuti pengaturan
browser. Kalau memakai `px`, teks tidak ikut berubah.

## Level 3

Jawaban berbeda untuk setiap website. Yang penting: nilainya diambil dari tab **Computed** (nilai akhir),
bukan dari Styles. Contoh bentuk catatan:

| Bagian | Nilai |
|---|---|
| Font isi | `"Noto Serif", Georgia, serif` |
| Ukuran isi | 18px |
| line-height isi | 30px (≈ 1.67) |
| Lebar paragraf | 680px |
| Ukuran judul | 36px |
