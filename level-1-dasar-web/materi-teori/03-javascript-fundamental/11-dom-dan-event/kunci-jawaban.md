# Kunci Jawaban: DOM dan Event

Perilaku `querySelector`, `textContent`, `innerHTML` (termasuk celah XSS), `localStorage`, dan
event delegation sudah dicek di browser Chromium sungguhan.

---

## Soal 1

```text
"Kopi"   querySelector mengambil yang pertama cocok
2
null     tidak ada elemen dengan id produk
```

## Soal 2

Script di `<head>` dijalankan **sebelum** `<body>` dibaca browser. Saat itu `#judul` belum ada,
jadi `querySelector` menghasilkan `null`.

Perbaikan:

1. Tambahkan `defer`: `<script src="app.js" defer></script>`. Script diunduh lebih awal tapi
   baru dijalankan setelah seluruh HTML dibaca.
2. Atau pindahkan tag `<script>` ke bagian paling bawah, sebelum `</body>`.

## Soal 3

a. Browser membaca komentar itu sebagai HTML. Gambar gagal dimuat (`src=x`), lalu kode di
   `onerror` **dijalankan** di halaman setiap orang yang membuka komentar. Penyerang bisa
   mencuri data sesi, mengubah tampilan, atau mengirim permintaan atas nama pengguna.
b. **XSS** (*Cross-Site Scripting*).
c. `div.textContent = komentar;`. Komentar tampil sebagai teks biasa dan tidak dijalankan.

## Soal 4

Event `submit` memiliki perilaku bawaan: mengirim form dan memuat ulang halaman. Item sempat
ditambahkan, lalu halaman dimuat ulang dan semua isi hilang.

```javascript
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const nama = input.value;
  daftar.append(buatItem(nama));
});
```

## Soal 5

- `simpan()` **langsung menjalankan** `simpan` saat baris ini dibaca, lalu memasang
  **hasilnya** (biasanya `undefined`) sebagai pendengar. Klik tidak melakukan apa-apa.
- `simpan` mengirim **fungsinya**, yang baru dijalankan saat tombol diklik. **Ini yang benar.**

## Soal 6

Contoh jawaban:

> Semua data disimpan di satu tempat (misalnya array `tugas`), dan hanya fungsi `render` yang
> boleh menggambar tampilan berdasarkan data itu. Setiap event hanya mengubah data lalu
> memanggil `render()`. Keuntungannya: tampilan selalu sesuai data, tidak ada elemen yang lupa
> dihapus atau diperbarui, dan bug lebih mudah dicari karena hanya ada satu tempat yang
> menggambar. Data yang sama juga mudah disimpan ke `localStorage`.

## Soal 7

`dataset.id` selalu berupa **teks** (`"1732500000000"`), sedangkan `t.id` berupa **angka**.
Perbandingan `t.id !== id` selalu `true` karena tipenya berbeda, sehingga tidak ada yang
tersaring.

```javascript
const id = Number(event.target.closest("li").dataset.id);
tugas = tugas.filter((t) => t.id !== id);
```

## Soal 8

`data` berisi teks `"[object Object],[object Object]"`. `localStorage` mengubah semua nilai
menjadi teks dengan cara bawaan, dan isi object hilang.

```javascript
// simpan
localStorage.setItem("tugas", JSON.stringify(tugas));

// ambil
function muatTugas() {
  const teks = localStorage.getItem("tugas");
  if (teks === null) return []; // belum pernah disimpan
  try {
    return JSON.parse(teks);
  } catch {
    return []; // isi rusak, mulai dari kosong
  }
}
```

## Soal 9

Contoh jawaban (dua sudah cukup):

- Harus ingat memanggil `render()` setiap kali data berubah. Kalau lupa sekali, tampilan dan
  data tidak sinkron.
- `render()` menghapus dan membuat ulang seluruh daftar walaupun hanya satu item yang berubah.
  Untuk daftar panjang, ini lambat.
- Kode membuat elemen (`createElement`, `append`, `classList`) panjang dan sulit dibaca
  dibandingkan menulis HTML.
- Event delegation, `dataset`, dan konversi tipe harus diurus sendiri.

React menjawab semuanya: state otomatis memicu render, hanya bagian yang berubah yang
diperbarui, dan tampilan ditulis dengan JSX yang mirip HTML.
