# Bab 8. Flexbox

> Prasyarat: [Bab 7](../bab-07-display-dan-overflow/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Flexbox adalah cara modern menyusun elemen **dalam satu arah**: berjajar mendatar (navbar, deret tombol)
atau bertumpuk tegak. Hampir setiap komponen di website sungguhan memakainya.

## 8.1 Wadah dan item

Kode: `contoh/01-flex-dasar.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Flexbox Dasar</title>
  <style>
    .baris {
      display: flex;                    /* anak-anaknya disusun dalam satu baris */
      gap: 16px;                        /* jarak antar item */
      justify-content: space-between;   /* pembagian di sumbu utama (mendatar) */
      align-items: center;              /* perataan di sumbu silang (tegak) */
      height: 150px;
      padding: 16px;
      background-color: #f1f5f9;
    }

    .item {
      padding: 16px;
      background-color: #bfdbfe;
    }
  </style>
</head>
<body>
  <div class="baris">
    <div class="item">Satu</div>
    <div class="item">Dua</div>
    <div class="item">Tiga</div>
  </div>
</body>
</html>
```

### Penjelasan kode

`display: flex` dipasang di **wadah** (`.baris`). Yang tersusun adalah **anak langsung**-nya (`.item`).

Flexbox punya dua sumbu:

```
                 sumbu utama (main axis) →  justify-content
            ┌──────────────────────────────────────────┐
  sumbu     │  [Satu]          [Dua]          [Tiga]   │
  silang ↓  │                                          │
  align-    └──────────────────────────────────────────┘
  items
```

| Property (di wadah) | Nilai | Arti |
|---|---|---|
| `flex-direction` | `row` (bawaan), `column` | Arah sumbu utama: mendatar atau tegak |
| `justify-content` | `flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly` | Pembagian ruang di **sumbu utama** |
| `align-items` | `stretch` (bawaan), `flex-start`, `center`, `flex-end` | Perataan di **sumbu silang** |
| `gap` | `16px` | Jarak antar item. Lebih rapi daripada margin. |

Kalau `flex-direction: column`, sumbunya bertukar: `justify-content` jadi tegak, `align-items` jadi
mendatar.

### Hasilnya (dari percobaan)

Tiga item berjajar: "Satu" di kiri, "Tiga" di kanan, "Dua" di tengah-tengah (`space-between`). Ketiganya
berada di tengah secara tegak di dalam wadah setinggi 150 px (`align-items: center`).

Coba di DevTools: di samping `.baris` di panel Elements ada label **flex**. Klik ikon kecil di samping
`display: flex` di Styles untuk membuka **Flexbox editor**, lalu klik nilai-nilai `justify-content` dan
lihat perubahannya.

### Menengahkan apa pun

```css
.wadah {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

Tiga baris ini menempatkan isi tepat di tengah wadah, mendatar dan tegak.

## 8.2 Ukuran item: `flex` dan `flex-wrap`

Kode: `contoh/02-grow-wrap.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Flex Grow dan Wrap</title>
  <style>
    .baris {
      display: flex;
      gap: 8px;
      margin-bottom: 16px;
    }

    .item {
      padding: 16px;
      background-color: #bbf7d0;
    }

    .rata { flex: 1; }   /* bagi ruang sisa sama rata */
    .dua { flex: 2; }    /* dapat dua bagian */

    .bungkus { flex-wrap: wrap; }   /* boleh turun ke baris baru */
    .kartu { flex: 1 1 200px; }     /* mulai 200px, boleh membesar dan mengecil */
  </style>
</head>
<body>
  <h2>flex: 1 (sama rata)</h2>
  <div class="baris">
    <div class="item rata">A</div>
    <div class="item rata">B</div>
    <div class="item rata dua">C (flex: 2)</div>
  </div>

  <h2>flex-wrap: wrap</h2>
  <div class="baris bungkus">
    <div class="item kartu">1</div>
    <div class="item kartu">2</div>
    <div class="item kartu">3</div>
    <div class="item kartu">4</div>
  </div>
</body>
</html>
```

### Penjelasan kode

`flex` (di **item**) adalah singkatan tiga nilai: `flex-grow flex-shrink flex-basis`.

| Penulisan | Arti |
|---|---|
| `flex: 1` | Ambil ruang sisa, dibagi sama rata dengan item lain yang `flex: 1` |
| `flex: 2` | Ambil dua bagian ruang sisa |
| `flex: 1 1 200px` | Mulai dari 200 px (*basis*), boleh membesar (grow 1) dan mengecil (shrink 1) |
| `flex-wrap: wrap` (di wadah) | Kalau tidak muat, item turun ke baris berikutnya |

### Hasilnya (dari percobaan, jendela 1000 piksel)

- Baris pertama: A dan B sama lebar, C kira-kira dua kali lebar A.
- Baris kedua: empat kartu muat dalam satu baris (masing-masing ≥ 200 px). Di jendela 500 piksel, kartu
  turun menjadi dua baris berisi dua kartu, dan setiap kartu melebar mengisi barisnya.

Pola `flex-wrap: wrap` + `flex: 1 1 200px` membuat deretan kartu yang menyesuaikan lebar layar **tanpa
media query**.

## 8.3 Navbar

Kode: `contoh/03-navbar.html`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Navbar dengan Flexbox</title>
  <style>
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    body { margin: 0; font-family: system-ui, sans-serif; }

    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 24px;
      background-color: #1e3a8a;
    }

    .navbar a {
      color: white;
      text-decoration: none;
    }

    .logo { font-weight: 700; font-size: 1.25rem; }

    .menu {
      display: flex;
      gap: 24px;
      list-style: none;   /* hilangkan titik daftar */
      margin: 0;
      padding: 0;
    }
  </style>
</head>
<body>
  <header class="navbar">
    <a class="logo" href="#">Perpustakaan</a>
    <nav>
      <ul class="menu">
        <li><a href="#">Katalog</a></li>
        <li><a href="#">Pinjam</a></li>
        <li><a href="#">Tentang</a></li>
      </ul>
    </nav>
  </header>
</body>
</html>
```

### Penjelasan kode

- Wadah `.navbar` flex dengan `space-between`: logo di kiri, `nav` di kanan, keduanya di tengah secara
  tegak.
- `.menu` juga flex: flexbox boleh bersarang. Setiap wadah flex hanya mengatur anak langsungnya.
- `list-style: none; margin: 0; padding: 0;` menghapus titik dan jarak bawaan `ul`.
- HTML-nya tetap semantik (`header`, `nav`, `ul`). CSS hanya mengubah tampilannya.

## Kesalahan umum

- Memasang `display: flex` di item, bukan di wadahnya.
- Bingung kenapa `justify-content` tidak bekerja tegak: cek `flex-direction`.
- `align-items: center` tidak terlihat berpengaruh karena wadah tidak punya tinggi lebih dari isinya.
- Memberi `width` persen pada item lalu menambah margin, sehingga tidak muat. Pakai `gap` dan `flex`.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Buka file `.html`-nya dengan **Open with Live Server**: soal ada di komentar paling atas, kodemu ditulis di bawah `<!-- Tulis kodemu di bawah ini -->`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Ketik ulang `contoh/03-navbar.html` tanpa salin-tempel.

**Selesai kalau:**
- [ ] Tampilan sama dengan contoh.

### Level 1: Flexbox Froggy dan menengahkan

File: [`latihan/01-tengah.html`](latihan/01-tengah.html)

Mainkan [Flexbox Froggy](https://flexboxfroggy.com/#id) sampai level 24 (catat di `jawaban.md` level yang membuatmu macet). Lalu di file ini buat kotak 200×200 yang berada tepat di tengah layar, mendatar dan tegak, dengan flexbox di `body` (beri `body` `min-height: 100vh` dan `margin: 0`).

**Selesai kalau:**
- [ ] Froggy selesai sampai level 24.
- [ ] Kotak tepat di tengah di berbagai ukuran jendela.

### Level 2: Kartu produk

File: [`latihan/02-kartu-produk.html`](latihan/02-kartu-produk.html)

Buat satu kartu buku: gambar sampul di kiri (lebar 120px), di kanan judul, penulis, dan di bagian paling bawah sisi kanan ada harga di kiri dan tombol "Pinjam" di kanan. Gunakan flexbox bersarang. Pakai gambar lokal atau kotak berwarna sebagai pengganti sampul.

**Selesai kalau:**
- [ ] Harga dan tombol berada di dasar kartu walaupun judulnya pendek.
- [ ] Tidak ada `position` atau `float`, hanya flexbox.

### Level 3: Deretan kartu responsif tanpa media query

File: [`latihan/03-deretan.html`](latihan/03-deretan.html)

Buat enam kartu buku yang: di layar lebar tampil tiga per baris; di layar sedang dua per baris; di HP satu per baris. **Tanpa media query**, hanya `flex-wrap` dan `flex-basis`. Catat di `jawaban.md` di lebar jendela berapa susunannya berubah, dan kenapa.

**Selesai kalau:**
- [ ] Susunan berubah 3 → 2 → 1 saat jendela dikecilkan.
- [ ] Tidak ada `@media`.

## Ringkasan

- `display: flex` di wadah, anak langsung menjadi item.
- `justify-content` = sumbu utama, `align-items` = sumbu silang, `gap` = jarak.
- `flex: 1` untuk berbagi ruang, `flex-wrap: wrap` + `flex-basis` untuk deretan yang menyesuaikan layar.

Berikutnya: [Bab 9. Grid](../bab-09-grid/materi.md)
