# Flexbox: Menyusun Elemen dalam Satu Baris atau Kolom

> Waktu baca: 20 menit. Setelah membaca, main [Flexbox Froggy](https://flexboxfroggy.com/)
> sampai level 10 untuk melatih intuisinya.

## Kenapa ini penting

Navbar dengan logo di kiri dan menu di kanan. Tombol yang tepat di tengah. Deretan kartu
produk yang turun ke baris baru di HP. Sebelum ada Flexbox, semua ini butuh trik yang
rumit. Sekarang cukup beberapa baris.

Flexbox juga dipakai terus di React dan Vue, termasuk di library seperti Tailwind
(`flex`, `justify-between`, `items-center` adalah Flexbox dengan nama pendek).

## Dua peran: wadah dan isi

Flexbox selalu melibatkan dua pihak:

- **Flex container** (wadah): elemen yang diberi `display: flex`.
- **Flex item** (isi): **anak langsung** dari wadah itu.

```html
<nav class="navbar">          <!-- container -->
  <a class="logo">Ruang</a>   <!-- item -->
  <ul class="menu">...</ul>   <!-- item -->
</nav>
```

```css
.navbar {
  display: flex;
}
```

Hanya anak langsung yang jadi item. Elemen `<li>` di dalam `<ul class="menu">` **bukan**
item dari `.navbar`. Kalau ingin `<li>` juga berjejer, `.menu` harus diberi `display: flex`
sendiri.

## Dua sumbu

```text
flex-direction: row (bawaan)

  main axis ──────────────────────────►
  ┌──────┐ ┌──────┐ ┌──────┐
  │ item │ │ item │ │ item │      ▲
  └──────┘ └──────┘ └──────┘      │ cross axis
                                  ▼
```

- **Main axis** (sumbu utama): arah item disusun. Dengan `flex-direction: row`, arahnya
  horizontal. Dengan `column`, vertikal.
- **Cross axis** (sumbu silang): tegak lurus dengan sumbu utama.

Kunci menghafal dua properti terpenting:

- `justify-content` → mengatur di **sumbu utama**.
- `align-items` → mengatur di **sumbu silang**.

Kalau `flex-direction` diubah ke `column`, perannya ikut berputar: `justify-content`
sekarang mengatur vertikal.

## Properti di wadah

```css
.wadah {
  display: flex;
  flex-direction: row;          /* row | column */
  justify-content: space-between; /* flex-start | center | flex-end | space-between | space-around */
  align-items: center;          /* stretch (bawaan) | flex-start | center | flex-end */
  flex-wrap: wrap;              /* nowrap (bawaan) | wrap */
  gap: 16px;                    /* jarak antar-item */
}
```

| Nilai `justify-content` | Hasil (3 item) |
|---|---|
| `flex-start` | `[A][B][C]          ` |
| `center` | `     [A][B][C]     ` |
| `flex-end` | `          [A][B][C]` |
| `space-between` | `[A]       [B]       [C]` |

Gunakan `gap` untuk jarak antar-item, bukan `margin` di setiap item. `gap` tidak membuat
jarak berlebih di ujung.

## Properti di item

```css
.item {
  flex: 1;          /* ambil bagian dari sisa ruang */
  min-width: 250px; /* jangan lebih sempit dari ini */
  align-self: flex-end; /* posisi sendiri di sumbu silang */
}
```

`flex: 1` di semua item membuat mereka berbagi ruang sama rata. Item dengan `flex: 2`
mendapat bagian dua kali lebih besar dari item dengan `flex: 1`.

## Tiga pola yang paling sering dipakai

### 1. Tepat di tengah

```css
.tengah {
  display: flex;
  justify-content: center; /* tengah horizontal */
  align-items: center;     /* tengah vertikal */
  min-height: 100vh;       /* wadah harus punya tinggi */
}
```

Kalau isinya tidak terlihat di tengah secara vertikal, biasanya wadahnya tidak lebih
tinggi dari isinya. Tidak ada ruang untuk ditengahkan.

### 2. Navbar: logo kiri, menu kanan

```css
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.menu {
  display: flex;
  gap: 24px;
  list-style: none;
}
```

### 3. Deretan kartu yang turun baris

```css
.daftar-kartu {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.kartu {
  flex: 1 1 250px; /* boleh membesar, boleh mengecil, ukuran awal 250px */
}
```

Di layar lebar, tiga atau empat kartu berjejer. Di HP, kartu turun ke baris baru karena
`flex-wrap: wrap`. Tanpa `wrap`, semua kartu dipaksa masuk satu baris dan menjadi sangat
sempit.

## Flexbox atau Grid?

- **Flexbox**: satu arah (satu baris **atau** satu kolom). Ukuran item ditentukan oleh
  isinya. Cocok untuk navbar, tombol berjejer, isi kartu.
- **Grid**: dua arah (baris **dan** kolom sekaligus). Cocok untuk tata letak halaman dan
  galeri yang rapi. Dibahas di topik berikutnya.

Keduanya sering dipakai bersama: Grid untuk tata letak besar, Flexbox di dalam setiap bagian.

## Kesalahan umum

- **Memberi `display: flex` ke item, bukan ke wadahnya.**
- **Mengira cucu ikut tersusun.** Hanya anak langsung yang jadi item.
- **Tertukar `justify-content` dan `align-items`**, apalagi setelah `flex-direction: column`.
- **Lupa `flex-wrap: wrap`**, sehingga kartu menyempit di HP.
- **Menengahkan vertikal tanpa tinggi wadah.**

## Ringkasan

- `display: flex` di wadah; anak langsungnya jadi item.
- `justify-content` di sumbu utama, `align-items` di sumbu silang.
- `gap` untuk jarak, `flex-wrap: wrap` supaya turun baris, `flex: 1` untuk berbagi ruang.
- Flexbox satu arah, Grid dua arah.

## Lanjut

- Praktikum: [flexbox](../../../materi-praktikum/02-latihan-css/soal/03-flexbox.md) dan
  [card component](../../../materi-praktikum/02-latihan-css/soal/04-card-component.md).
- Topik berikutnya: [Responsive dan Grid](../03-responsive-dan-grid/teori.md).
