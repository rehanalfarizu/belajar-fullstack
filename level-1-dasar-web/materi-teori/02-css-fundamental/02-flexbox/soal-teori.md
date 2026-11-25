# Soal Teori: Flexbox

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Siapa item-nya?

```html
<header class="atas">
  <h1>Ruang Situs</h1>
  <nav>
    <a href="#">Layanan</a>
    <a href="#">Harga</a>
  </nav>
</header>
```

Kamu menulis `.atas { display: flex; }`.

a. Elemen apa saja yang menjadi flex item?
b. Apakah dua tautan `<a>` ikut diatur oleh flex `.atas`? Bagaimana supaya keduanya
   berjejer dengan jarak 16px?

## Soal 2: Sumbu

a. Dengan `flex-direction: row`, `justify-content: center` menengahkan ke arah mana?
b. Dengan `flex-direction: column`, `justify-content: center` menengahkan ke arah mana?
c. Properti apa yang mengatur posisi di sumbu silang?

## Soal 3: Gambar hasilnya

Gambar susunan tiga kotak A, B, C dalam wadah lebar untuk setiap kasus:

a. `justify-content: flex-end`
b. `justify-content: space-between`
c. `justify-content: center`

## Soal 4: Tepat di tengah yang gagal

```css
.halaman-login {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

Form login sudah di tengah secara horizontal, tapi menempel di atas, tidak di tengah
secara vertikal. Kenapa? Perbaiki.

## Soal 5: Berbagi ruang

Wadah selebar 600px (tanpa gap) berisi tiga item: item A `flex: 1`, item B `flex: 2`,
item C `flex: 1`. Isi item dianggap tidak memakan ruang. Berapa lebar masing-masing?

## Soal 6: Kartu di HP

Deretan enam kartu produk ditulis dengan:

```css
.daftar { display: flex; gap: 16px; }
.kartu { flex: 1; }
```

Di HP, kartu menjadi sangat sempit dan teksnya bertumpuk. Apa penyebabnya, dan bagaimana
memperbaikinya?

## Soal 7: Flexbox atau Grid?

Pilih yang lebih cocok dan jelaskan singkat:

a. Navbar: logo di kiri, tiga menu di kanan
b. Galeri foto 3 kolom × 4 baris yang rapi
c. Tombol "Batal" dan "Simpan" berjejer di kanan bawah form
d. Tata letak halaman: header, sidebar, isi, footer
