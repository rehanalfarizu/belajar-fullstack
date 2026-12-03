# Kunci Bab 8. Flexbox

[Kembali ke materi](materi.md)

## Level 1

```css
body {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
}

.kotak {
  width: 200px;
  height: 200px;
  background-color: #1d4ed8;
}
```

`min-height: 100vh` diperlukan supaya `body` setinggi layar. Tanpa itu, `body` hanya setinggi isinya dan
`align-items: center` tidak terlihat.

## Level 2

```html
<article class="kartu">
  <div class="sampul" role="img" aria-label="Sampul Laskar Pelangi"></div>
  <div class="info">
    <h2>Laskar Pelangi</h2>
    <p>Andrea Hirata</p>
    <div class="aksi">
      <span class="harga">Rp85.000</span>
      <button type="button">Pinjam</button>
    </div>
  </div>
</article>
```

```css
.kartu {
  display: flex;
  gap: 16px;
  max-width: 480px;
  padding: 16px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
}

.sampul {
  flex: 0 0 120px;   /* tidak membesar, tidak mengecil, tetap 120px */
  height: 180px;
  background-color: #93c5fd;
}

.info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.aksi {
  margin-top: auto;  /* dorong ke bawah sejauh mungkin */
  display: flex;
  justify-content: space-between;
  align-items: center;
}
```

Kuncinya `margin-top: auto` di dalam wadah flex kolom: margin otomatis menghabiskan sisa ruang, sehingga
`.aksi` terdorong ke dasar.

## Level 3

```css
.deretan {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.kartu {
  flex: 1 1 280px;
}
```

Dengan basis 280px dan gap 16px, tiga kartu butuh minimal 3 × 280 + 2 × 16 = 872px lebar wadah. Di bawah itu
hanya muat dua (minimal 576px), dan di bawah 576px hanya satu. Angka persisnya bergantung pada margin
`body`, jadi catatanmu boleh sedikit berbeda.

Kekurangan: kalau jumlah kartu tidak habis dibagi, kartu di baris terakhir melebar (misalnya satu kartu
selebar penuh). Grid (bab 9) menyelesaikan ini.
