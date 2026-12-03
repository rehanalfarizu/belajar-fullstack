# Kunci Bab 13. Form dan Aksesibilitas Visual

[Kembali ke materi](materi.md)

## Level 1

Jawaban berbeda untuk setiap website. Situs yang memakai abu-abu muda untuk teks isi atau teks putih di atas
tombol berwarna terang paling sering gagal.

## Level 2

Bagian yang paling sering bermasalah:

```css
.form {
  display: grid;
  gap: 16px;
  max-width: 720px;
}

@media (min-width: 768px) {
  .form {
    grid-template-columns: 1fr 1fr;
  }

  .form fieldset,
  .form .penuh,
  .form button {
    grid-column: 1 / -1;   /* dari garis pertama sampai terakhir: selebar penuh */
  }
}

fieldset {
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 12px 16px;
}

.pilihan {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
}

input[type="radio"],
input[type="checkbox"] {
  width: 20px;
  height: 20px;
  accent-color: #1d4ed8;   /* warna centang dan titik radio */
}
```

Setiap pasangan radio/checkbox dan labelnya dibungkus `div class="pilihan"`. `grid-column: 1 / -1`
membuat elemen membentang dari kolom pertama sampai terakhir.

## Level 3

```css
:root {
  --latar: #ffffff;
  --teks: #1e293b;
  --teks-lemah: #475569;
  --garis: #64748b;
  --utama: #1d4ed8;
  --teks-di-utama: #ffffff;
  --error: #b91c1c;
}

@media (prefers-color-scheme: dark) {
  :root {
    --latar: #0f172a;
    --teks: #e2e8f0;
    --teks-lemah: #94a3b8;
    --garis: #94a3b8;
    --utama: #93c5fd;
    --teks-di-utama: #0f172a;
    --error: #fca5a5;
  }
}

body { background-color: var(--latar); color: var(--teks); }
input { background-color: var(--latar); color: var(--teks); border: 1px solid var(--garis); }
small { color: var(--teks-lemah); }
button { background-color: var(--utama); color: var(--teks-di-utama); }
input:user-invalid { border-color: var(--error); }
```

Perhatikan `--teks-di-utama`: di mode gelap, warna utama menjadi biru **muda**, sehingga teks di atasnya
harus gelap. Banyak mode gelap gagal kontras justru di tombol.
