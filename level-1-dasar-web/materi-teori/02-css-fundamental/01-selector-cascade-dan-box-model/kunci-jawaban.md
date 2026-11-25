# Kunci Jawaban: Selector, Cascade, dan Box Model

---

## Soal 1

a. `a` → **ketiganya** (Beranda, Proyek, Kontak).
b. `.menu a` → **Beranda dan Proyek** (di mana saja di dalam `.menu`).
c. `.menu > a` → **tidak ada**. Anak langsung `.menu` adalah `<ul>`, bukan `<a>`.
d. `li:first-child a` → **Beranda**.

## Soal 2

a. `h1` → 0,0,1
b. `.kartu .judul` → 0,2,0
c. `#utama .kartu p` → 1,1,1
d. `input[type="email"]` → 0,1,1 (selector atribut dihitung seperti class)
e. `a:hover` → 0,1,1 (pseudo-class dihitung seperti class)

## Soal 3

**Hijau.**

1. Keempat aturan cocok dengan tombol itu.
2. Bandingkan specificity: `.form .tombol` = 0,2,0 adalah yang tertinggi. `.tombol` = 0,1,0
   (dua kali), `button` = 0,0,1.
3. Karena ada satu pemenang specificity, urutan penulisan tidak berpengaruh. `.tombol`
   oranye yang ditulis terakhir tetap kalah.

## Soal 4

a. 200 + 30 + 30 (padding kiri-kanan) + 2 + 2 (border) = **264px**.
   Padding `10px 30px` artinya atas-bawah 10px, kiri-kanan 30px.
b. **200px**.
c. 200 − 60 − 4 = **136px**.
d. **Tidak.** Margin adalah jarak di luar elemen. Ia memakan ruang di halaman, tapi tidak
   termasuk lebar kotak yang terlihat.

## Soal 5

**24px.** Margin vertikal dua elemen block yang berurutan menyatu (*margin collapsing*),
dan yang dipakai adalah yang lebih besar, bukan jumlahnya (40px).

## Soal 6

- **Ya**, `<p>` berwarna navy. `color` adalah properti yang diwariskan.
- **Tidak**, `<p>` tidak punya padding sendiri. `padding` tidak diwariskan. (Teks `<p>`
  tetap terlihat menjorok karena berada di dalam padding milik `section`.)

## Soal 7

Masalahnya:

- `!important` mengalahkan hampir semua aturan lain. Saat ingin mengubah gaya itu nanti,
  dia harus memakai `!important` lagi, dan terjadi "perang" `!important`.
- Penyebab sebenarnya tidak pernah dipahami.

Yang seharusnya diperiksa: buka DevTools → tab Elements → panel Styles. Aturan yang kalah
ditampilkan dicoret. Lihat aturan mana yang menang dan kenapa (specificity lebih tinggi,
atau ditulis belakangan), lalu perbaiki selectornya.

## Soal 8

`rem` mengikuti ukuran huruf dasar yang diatur pengguna di browser. Pengguna yang
memperbesar ukuran huruf karena penglihatannya kurang akan melihat teks ikut membesar.
Dengan `px`, ukurannya tetap 16px apa pun pengaturan pengguna.
