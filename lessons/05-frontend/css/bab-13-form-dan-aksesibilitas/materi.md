# Bab 13. Form dan Aksesibilitas Visual

> Prasyarat: [Bab 12](../bab-12-pseudo-transisi-animasi/materi.md) dan Kelas HTML bab 12 (form). Kode contoh di folder
> [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

Bab ini menggabungkan hampir semua yang sudah dipelajari untuk dua hal yang ada di setiap aplikasi:
form yang nyaman diisi, dan tampilan yang bisa dipakai semua orang.

## 13.1 Form

Kode: `contoh/01-form.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Form yang Rapi</title>
  <style>
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    body { font-family: system-ui, sans-serif; }

    .form {
      max-width: 420px;
      display: grid;
      gap: 16px;
    }

    .kolom {
      display: grid;
      gap: 4px;
    }

    label { font-weight: 600; }

    input {
      font: inherit;            /* input tidak mewarisi font secara bawaan */
      padding: 10px 12px;
      border: 1px solid #64748b;
      border-radius: 6px;
    }

    input:focus-visible {
      outline: 3px solid #93c5fd;
      border-color: #1d4ed8;
    }

    /* merah hanya setelah pengguna berinteraksi, bukan saat halaman baru dibuka */
    input:user-invalid {
      border-color: #b91c1c;
    }

    small { color: #475569; }

    button {
      font: inherit;
      padding: 12px;
      border: none;
      border-radius: 6px;
      background-color: #1d4ed8;
      color: white;
    }
  </style>
</head>
<body>
  <form class="form" action="#" method="post">
    <div class="kolom">
      <label for="nama">Nama lengkap</label>
      <input type="text" id="nama" name="nama" required>
    </div>
    <div class="kolom">
      <label for="email">Email</label>
      <input type="email" id="email" name="email" required aria-describedby="email-bantuan">
      <small id="email-bantuan">Pakai email kampus.</small>
    </div>
    <button type="submit">Daftar</button>
  </form>
</body>
</html>
```

### Penjelasan kode

| Kode | Kenapa |
|---|---|
| `.form { display: grid; gap: 16px; }` | Jarak antarbaris form rapi tanpa margin satu per satu |
| `.kolom { display: grid; gap: 4px; }` | Label di atas input, dekat dengan inputnya |
| `font: inherit` | **Input, button, dan textarea tidak mewarisi font** dari `body`. Tanpa ini, teks di dalamnya tampil lebih kecil dengan font berbeda. |
| `padding: 10px 12px` | Kotak isian yang cukup besar untuk disentuh |
| `input:focus-visible` | Garis fokus yang jelas |
| `input:user-invalid` | Garis merah **hanya setelah** pengguna mengisi atau mencoba mengirim. `:invalid` biasa langsung memerahkan kolom wajib yang masih kosong saat halaman dibuka, dan itu terasa seperti dimarahi sebelum mulai. |
| `aria-describedby="email-bantuan"` | Menghubungkan teks bantuan dengan input, supaya pembaca layar membacakannya saat input difokus |

### Hasilnya (dari percobaan)

- Teks di dalam input memakai font yang sama dengan halaman.
- Saat halaman dibuka, garis input abu-abu walaupun kolomnya wajib dan kosong.
- Setelah mengetik "abc" di email lalu pindah ke kolom lain, garis email menjadi merah.

## 13.2 Kontras dan warna

Kode: `contoh/02-kontras.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kontras Warna</title>
  <style>
    .buruk { color: #cbd5e1; }
    .baik { color: #334155; }
    .hijau { color: #16a34a; }
  </style>
</head>
<body>
  <p class="buruk">Teks abu-abu muda di atas putih: sulit dibaca.</p>
  <p class="baik">Teks abu-abu gelap di atas putih: mudah dibaca.</p>
  <p class="status-buruk">Status: <span class="hijau">●</span></p>
  <p class="status-baik">Status: <span class="hijau">● Tersedia</span></p>
</body>
</html>
```

### Penjelasan kode

**Kontras** adalah perbedaan terang antara teks dan latarnya, ditulis sebagai rasio. Standar aksesibilitas
web (WCAG) meminta minimal **4.5 : 1** untuk teks biasa dan **3 : 1** untuk teks besar.

### Hasilnya (diukur dengan DevTools)

| Teks | Rasio kontras | Lolos? |
|---|---|---|
| `#cbd5e1` di atas putih | sekitar 1.5 : 1 | tidak |
| `#334155` di atas putih | sekitar 10 : 1 | ya |

Cara mengukur: Inspect teks → di Styles, klik kotak warna di samping `color` → pemilih warna menampilkan
**Contrast ratio** beserta tanda centang atau silang.

**Jangan menyampaikan informasi hanya dengan warna.** Status "●" hijau tidak berarti apa-apa bagi orang
yang buta warna (sekitar 1 dari 12 laki-laki) atau pembaca layar. Tambahkan teks: "● Tersedia".

## 13.3 Daftar periksa aksesibilitas visual

- [ ] Kontras teks minimal 4.5 : 1.
- [ ] Fokus keyboard selalu terlihat (`:focus-visible`), tidak ada `outline: none` tanpa pengganti.
- [ ] Informasi tidak hanya lewat warna.
- [ ] Target sentuh minimal sekitar 44×44 px di HP.
- [ ] Halaman tetap bisa dipakai saat diperbesar 200% (`Ctrl` + `+`), tanpa scroll menyamping.
- [ ] Ukuran huruf memakai `rem`.
- [ ] Animasi menghormati `prefers-reduced-motion`.
- [ ] Lighthouse Accessibility 100.

## Kesalahan umum

- Lupa `font: inherit` di input dan button.
- Memakai `placeholder` abu-abu muda sebagai pengganti label.
- `:invalid` yang memerahkan form sebelum pengguna mulai mengisi.
- Teks abu-abu muda karena "terlihat elegan".
- Garis fokus dihapus karena "tidak cantik".

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Ketik ulang `contoh/01-form.html`. Lalu hapus `font: inherit` dari `input` dan bandingkan.

**Selesai kalau:**
- [ ] Kamu bisa menjelaskan apa yang berubah saat `font: inherit` dihapus.

### Level 1: Ukur kontras

Tidak ada kode, jawab di `latihan/jawaban.md`.

Buka tiga website (kampus, toko online, satu situs pemerintah). Untuk masing-masing, ukur rasio kontras teks isi dan satu tombol dengan DevTools. Catat di `latihan/jawaban.md` beserta lolos atau tidak.

**Selesai kalau:**
- [ ] Enam pengukuran tercatat.

### Level 2: Form pendaftaran UKM yang rapi

File: [`latihan/02-form-ukm.html`](latihan/02-form-ukm.html)

Salin form pendaftaran UKM dari Kelas HTML bab 12 (`kelas-html/bab-12-form/latihan/03-daftar-ukm-validasi.html`). Beri CSS: satu kolom di HP, dua kolom mulai 768px (nama dan NIM berdampingan, dst.), `fieldset` rapi, radio dan checkbox sejajar dengan labelnya, error dengan `:user-invalid`, fokus jelas.

**Selesai kalau:**
- [ ] Rapi di 375 dan 1024.
- [ ] Semua checklist 13.3 terpenuhi.
- [ ] Lighthouse Accessibility 100.

### Level 3: Mode gelap otomatis

File: [`latihan/03-mode-gelap.html`](latihan/03-mode-gelap.html)

Lanjutkan form Level 2. Pakai variabel warna (bab 4), lalu tambahkan `@media (prefers-color-scheme: dark)` yang hanya menimpa variabel. Semua pasangan warna teks dan latar di **kedua** mode harus lolos kontras 4.5 : 1. Uji dengan DevTools → Rendering → Emulate prefers-color-scheme.

**Selesai kalau:**
- [ ] Mode gelap aktif otomatis mengikuti sistem.
- [ ] Semua kontras lolos di kedua mode (catat di `jawaban.md`).

## Ringkasan

- Form: grid untuk susunan, `font: inherit`, padding cukup, fokus jelas, `:user-invalid` untuk error.
- Kontras minimal 4.5 : 1, ukur dengan DevTools.
- Informasi tidak hanya lewat warna.

Berikutnya: [Bab 14. Proyek akhir: menata website perpustakaan](../../../../projects/beginner/perpustakaan-css/materi.md)
