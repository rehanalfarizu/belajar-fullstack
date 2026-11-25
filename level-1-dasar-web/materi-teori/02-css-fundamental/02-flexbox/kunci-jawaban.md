# Kunci Jawaban: Flexbox

---

## Soal 1

a. `<h1>` dan `<nav>` (anak langsung `.atas`).
b. **Tidak.** `<a>` adalah cucu, bukan anak langsung. Berikan flex ke `<nav>`:

```css
.atas nav {
  display: flex;
  gap: 16px;
}
```

(Lebih rapi lagi: beri `<nav>` sebuah class, misalnya `.menu`.)

## Soal 2

a. Horizontal (ke tengah kiri-kanan).
b. Vertikal (ke tengah atas-bawah), karena sumbu utama sekarang vertikal.
c. `align-items` (untuk semua item) dan `align-self` (untuk satu item).

## Soal 3

```text
a. flex-end:       [                    A B C]
b. space-between:  [A           B           C]
c. center:         [          A B C          ]
```

## Soal 4

Wadah `.halaman-login` setinggi isinya saja, jadi tidak ada ruang vertikal untuk
ditengahkan. Beri tinggi:

```css
.halaman-login {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}
```

## Soal 5

Total bagian: 1 + 2 + 1 = 4. Setiap bagian 600 / 4 = 150px.

- A: **150px**
- B: **300px**
- C: **150px**

## Soal 6

Tanpa `flex-wrap`, semua item dipaksa masuk satu baris (bawaannya `nowrap`). Di layar
sempit, enam kartu berbagi lebar HP.

```css
.daftar {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.kartu {
  flex: 1 1 250px;
}
```

Sekarang setiap kartu punya ukuran awal 250px. Kalau tidak muat, kartu turun ke baris baru.

## Soal 7

a. **Flexbox**: satu baris, dengan `justify-content: space-between`.
b. **Grid**: baris dan kolom sekaligus, ukuran sel seragam.
c. **Flexbox**: satu baris kecil, `justify-content: flex-end` dan `gap`.
d. **Grid**: tata letak dua arah. Di dalam setiap bagian (misalnya header) boleh memakai
   Flexbox.
