# Bab 9. DOM

> Prasyarat: [Bab 8](../bab-08-string-angka-tanggal/materi.md) dan Kelas HTML. Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/). Mulai bab ini, contoh dibuka dengan **Live Server**.

Saat browser membaca HTML, ia membuat **DOM** (*Document Object Model*): pohon objek, satu objek untuk setiap
elemen. JavaScript mengubah halaman dengan mengubah objek-objek itu. Yang kamu lihat di DevTools → Elements
adalah DOM, bukan file HTML-mu.

## 9.1 Memilih dan mengubah elemen

Kode: `contoh/01-pilih-ubah.html` dan `contoh/01-pilih-ubah.js`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Memilih dan Mengubah Elemen</title>
  <style>
    .buka { color: green; }
  </style>
  <script src="01-pilih-ubah.js" defer></script>
</head>
<body>
  <h1 id="judul">Perpustakaan Kampus</h1>
  <p class="status">Status: memuat...</p>
  <p><a id="tautan" href="#">tautan</a></p>
</body>
</html>
```

```js
const judul = document.querySelector("#judul");
const status = document.querySelector(".status");

console.log(judul.textContent);

judul.textContent = "Perpustakaan Kampus Amikom";
status.textContent = "Status: buka";
status.classList.add("buka");

const tautan = document.querySelector("#tautan");
tautan.setAttribute("href", "https://developer.mozilla.org/id/");
tautan.textContent = "Belajar di MDN";
```

### Penjelasan kode

| Kode | Arti |
|---|---|
| `document.querySelector("#judul")` | Elemen **pertama** yang cocok dengan selector CSS (Kelas CSS bab 2). Kalau tidak ada: `null`. |
| `document.querySelectorAll("li")` | **Semua** yang cocok, bisa diulang dengan `for...of` |
| `el.textContent` | Baca atau ganti teks di dalam elemen |
| `el.classList.add("buka")` | Tambah class. Ada juga `remove`, `toggle`, `contains`. Gaya tetap ditulis di CSS. |
| `el.setAttribute("src", ...)` | Ubah atribut |

### Hasilnya (dari percobaan)

- Console mencetak `Perpustakaan Kampus` (teks sebelum diubah).
- Judul menjadi "Perpustakaan Kampus Amikom", status "Status: buka" berwarna hijau, dan tautan berubah
  menjadi "Belajar di MDN" yang mengarah ke MDN.
- View Page Source tetap menunjukkan HTML asli. DevTools → Elements menunjukkan hasil perubahan. Itulah
  bedanya file HTML dan DOM.

Kenapa `defer` penting (bab 1): tanpa `defer`, script di `head` berjalan sebelum `h1` dibuat, sehingga
`querySelector` menghasilkan `null` dan baris berikutnya error `Cannot set properties of null`.

## 9.2 Membuat elemen

Kode: `contoh/02-buat-elemen.html` dan `contoh/02-buat-elemen.js`

```js
const daftar = document.querySelector("#daftar");
const judulBaru = ["Filosofi Teras", "Atomic Habits", "<b>Judul aneh</b>"];

for (const judul of judulBaru) {
  const li = document.createElement("li");
  li.textContent = judul;       // aman: ditampilkan sebagai teks
  daftar.append(li);
}

console.log(daftar.children.length);
```

### Hasilnya (dari percobaan)

Tiga item daftar muncul. Item ketiga tampil apa adanya sebagai teks `<b>Judul aneh</b>`, **tidak** menjadi
tebal. Console mencetak `3`.

| Kode | Arti |
|---|---|
| `document.createElement("li")` | Buat elemen baru (belum terlihat) |
| `li.textContent = judul` | Isi teksnya |
| `daftar.append(li)` | Masukkan ke halaman, di akhir `daftar` |

### `textContent` atau `innerHTML`?

`el.innerHTML = "<b>...</b>"` membaca teks sebagai **HTML**. Kalau teks itu berasal dari pengguna (nama,
komentar, hasil pencarian), orang jahat bisa mengisi kode yang ikut dijalankan di halaman orang lain. Ini
celah keamanan bernama **XSS**. Aturan kelas ini: **data selalu lewat `textContent`**, elemen dibuat dengan
`createElement`. `innerHTML` hanya untuk HTML tetap yang kamu tulis sendiri.

## 9.3 Pola render: data → tampilan

Kode: `contoh/03-render.html` dan `contoh/03-render.js`

```js
const katalog = [
  { judul: "Laskar Pelangi", stok: 3 },
  { judul: "Sapiens", stok: 0 },
  { judul: "Bumi Manusia", stok: 1 },
];

function render(data) {
  const ul = document.querySelector("#katalog");
  ul.replaceChildren();                       // kosongkan dulu

  for (const buku of data) {
    const li = document.createElement("li");
    li.textContent = `${buku.judul} (stok ${buku.stok})`;
    if (buku.stok === 0) {
      li.classList.add("habis");
    }
    ul.append(li);
  }

  const tersedia = data.filter((b) => b.stok > 0).length;
  document.querySelector("#ringkasan").textContent = `${tersedia} dari ${data.length} judul tersedia`;
}

render(katalog);
```

### Hasilnya (dari percobaan)

Tiga buku tampil, "Sapiens (stok 0)" berwarna merah, dan ringkasan "2 dari 3 judul tersedia".

Ini pola terpenting di bab ini, dan dasar React nanti:

1. Data disimpan di array/objek.
2. Satu fungsi `render(data)` **mengosongkan** tampilan (`replaceChildren()`), lalu menggambarnya ulang
   seluruhnya dari data.
3. Kalau data berubah, ubah datanya, lalu panggil `render` lagi. Jangan mengutak-atik elemen satu per satu.

## Kesalahan umum

- `querySelector("judul")` tanpa `#`: mencari elemen `<judul>`, hasilnya `null`.
- Script tanpa `defer`, lalu `null`.
- `innerHTML` untuk data pengguna.
- Mengatur gaya langsung (`el.style.color = "red"`) padahal cukup menambah class.
- Lupa mengosongkan daftar sebelum render ulang, sehingga isinya dobel.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

- File `.js` tanpa pasangan `.html` dijalankan dengan Node dari folder repo, misalnya `node level-1-dasar-web/kelas-javascript/bab-09-dom/latihan/01-....js`. Di bagian bawah file ada **uji otomatis**: kerjakan sampai semua baris menampilkan `LULUS`. Jangan ubah bagian uji.
- File `.html` dibuka dengan **Open with Live Server**, dan JavaScript-nya ditulis di file `.js` dengan nama yang sama.
- Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Buat ulang `contoh/03-render.html` dan `contoh/03-render.js` di folder `latihan/` (beri nama `00-pemanasan.html` dan `00-pemanasan.js`) tanpa copy-paste.

**Selesai kalau:**
- [ ] Tampilan sama dengan contoh.

### Level 1: Kartu profil dari data

File: [`latihan/01-profil.html`](latihan/01-profil.html) dan [`latihan/01-profil.js`](latihan/01-profil.js)

HTML sudah berisi kerangka kartu kosong. Di `01-profil.js`, isi kartu dari objek `profil`: nama ke `#nama`, prodi ke `#prodi`, dan setiap keahlian menjadi `li` di `#keahlian`. Kalau `profil.tersedia` `true`, tambahkan class `tersedia` ke `.kartu`.

**Selesai kalau:**
- [ ] Semua isi kartu berasal dari objek, tidak ada teks profil yang diketik di HTML.
- [ ] Ubah isi objek: tampilan ikut berubah setelah dimuat ulang.

### Level 2: Tabel dari array objek

File: [`latihan/02-tabel.html`](latihan/02-tabel.html) dan [`latihan/02-tabel.js`](latihan/02-tabel.js)

Render array `peminjaman` menjadi baris `tbody` tabel (kolom: Nama, Judul, Jatuh tempo). Baris yang `terlambat: true` diberi class `terlambat`. Di `tfoot`, tampilkan jumlah yang terlambat. Pakai pola fungsi `render(data)`.

**Selesai kalau:**
- [ ] Empat baris tampil, dua bertanda terlambat.
- [ ] `tfoot` menampilkan `Terlambat: 2`.
- [ ] Tidak memakai `innerHTML`.

### Level 3: Buktikan XSS, lalu tutup

File: [`latihan/03-xss.html`](latihan/03-xss.html) dan [`latihan/03-xss.js`](latihan/03-xss.js)

File `.js` berisi data komentar yang salah satunya "jahat". Kodenya memakai `innerHTML`. Jalankan dan catat di `jawaban.md` apa yang terjadi (perhatikan Console dan gambar yang rusak). Lalu ubah kodenya dengan `createElement` dan `textContent` sehingga komentar jahat tampil sebagai teks biasa. Ini hanya boleh diuji di halamanmu sendiri.

**Selesai kalau:**
- [ ] Sebelum diperbaiki: Console mencetak pesan dari komentar jahat.
- [ ] Sesudah: komentar jahat tampil sebagai teks, Console bersih.

## Ringkasan

- `querySelector` / `querySelectorAll` dengan selector CSS.
- `textContent`, `classList`, `setAttribute`, `createElement`, `append`, `replaceChildren`.
- Data pengguna selalu lewat `textContent`.
- Pola render: data → fungsi `render` → tampilan.

Berikutnya: [Bab 10. Event](../bab-10-event/materi.md)
