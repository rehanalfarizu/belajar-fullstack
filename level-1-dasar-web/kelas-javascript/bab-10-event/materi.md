# Bab 10. Event

> Prasyarat: [Bab 9](../bab-09-dom/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

**Event** adalah kejadian di halaman: tombol diklik, huruf diketik, form dikirim, halaman digulir.
JavaScript bisa "mendengarkan" event dan menjalankan fungsi saat event itu terjadi.

## 10.1 `addEventListener`

Kode: `contoh/01-klik.html` dan `contoh/01-klik.js`

```js
let jumlah = 0;
const tampil = document.querySelector("#jumlah");

function render() {
  tampil.textContent = jumlah;
}

document.querySelector("#tambah").addEventListener("click", () => {
  jumlah = jumlah + 1;
  render();
});

document.querySelector("#reset").addEventListener("click", () => {
  jumlah = 0;
  render();
});
```

### Penjelasan kode

`elemen.addEventListener("click", fungsi)`: "kalau elemen ini diklik, jalankan fungsi ini". Fungsinya
**tidak** dipanggil sekarang, tapi disimpan dan dipanggil browser setiap kali event terjadi.

Pola render dari bab 9 dipakai lagi: event **mengubah data** (`jumlah`), lalu `render()` menggambar ulang.

### Hasilnya (dari percobaan)

Tiga kali klik "Tambah" menampilkan 3. "Reset" kembali ke 0. Tombol juga bisa dipakai dengan keyboard:
Tab ke tombol, tekan Enter atau Spasi. Itu sebabnya selalu pakai `<button>`, bukan `<div>` yang diklik
(Kelas HTML bab 14).

## 10.2 Event `input` dan objek event

Kode: `contoh/02-cari.html` dan `contoh/02-cari.js`

```js
const katalog = ["Laskar Pelangi", "Sang Pemimpi", "Bumi Manusia", "Sapiens", "Filosofi Teras"];

function render(kata) {
  const cocok = katalog.filter((j) => j.toLowerCase().includes(kata.trim().toLowerCase()));
  const ul = document.querySelector("#hasil");
  ul.replaceChildren();
  for (const j of cocok) {
    const li = document.createElement("li");
    li.textContent = j;
    ul.append(li);
  }
  document.querySelector("#info").textContent = `${cocok.length} buku ditemukan`;
}

document.querySelector("#cari").addEventListener("input", (event) => {
  render(event.target.value);
});

render("");
```

### Penjelasan kode

- Event `input` terjadi **setiap kali isi berubah** (setiap huruf). Event `change` baru terjadi setelah
  selesai mengisi dan pindah fokus.
- Fungsi listener menerima **objek event**. `event.target` adalah elemen tempat event terjadi, dan
  `event.target.value` adalah isinya.
- `aria-live="polite"` di HTML membuat pembaca layar mengumumkan perubahan "3 buku ditemukan".

### Hasilnya (dari percobaan)

Awalnya kelima buku tampil dengan info "5 buku ditemukan". Mengetik "an" menyisakan 3 buku (Laskar
Pelangi, Sang Pemimpi, Bumi Manusia). Mengetik "PELANGI" menemukan Laskar Pelangi, karena keduanya
diubah ke huruf kecil.

## 10.3 Delegasi event

Kode: `contoh/03-delegasi.html` dan `contoh/03-delegasi.js`

```js
// satu listener di induk, bukan satu per tombol
document.querySelector("#daftar").addEventListener("click", (event) => {
  const tombol = event.target.closest(".hapus");
  if (!tombol) {
    return;                      // yang diklik bukan tombol hapus
  }
  const li = tombol.closest("li");
  document.querySelector("#log").textContent = `Dihapus: ${li.dataset.judul}`;
  li.remove();
});
```

### Penjelasan kode

Event "naik" dari elemen yang diklik ke induk-induknya (*bubbling*). Jadi satu listener di `ul` bisa
menangani klik di tombol mana pun di dalamnya, **termasuk tombol yang ditambahkan belakangan** oleh
`render`.

| Kode | Arti |
|---|---|
| `event.target.closest(".hapus")` | Dari elemen yang diklik, naik ke atas sampai ketemu `.hapus`. `null` kalau tidak ada. |
| `if (!tombol) return;` | Klik di teks `li` (bukan tombol) diabaikan |
| `li.dataset.judul` | Membaca atribut `data-judul`. Atribut `data-*` adalah tempat menyimpan data kecil di elemen. |
| `li.remove()` | Hapus elemen dari halaman |

### Hasilnya (dari percobaan)

Klik "Hapus" pada Sapiens: baris itu hilang, dan muncul "Dihapus: Sapiens". Klik pada teks "Laskar Pelangi"
(bukan tombolnya) tidak melakukan apa-apa.

## Kesalahan umum

- `addEventListener("click", render())`: dengan tanda kurung, `render` dipanggil **sekarang** dan hasilnya
  (`undefined`) yang didaftarkan. Tulis `render` tanpa kurung, atau `() => render()`.
- Memakai `onclick="..."` di HTML. Pisahkan perilaku di file JS.
- Menambah listener di dalam `render`, sehingga setiap render menambah listener baru dan satu klik
  dijalankan berkali-kali. Pakai delegasi.
- `<div>` yang bisa diklik: tidak bisa dipakai dengan keyboard.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

- File `.js` tanpa pasangan `.html` dijalankan dengan Node dari folder repo, misalnya `node level-1-dasar-web/kelas-javascript/bab-10-event/latihan/01-....js`. Di bagian bawah file ada **uji otomatis**: kerjakan sampai semua baris menampilkan `LULUS`. Jangan ubah bagian uji.
- File `.html` dibuka dengan **Open with Live Server**, dan JavaScript-nya ditulis di file `.js` dengan nama yang sama.
- Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Buat ulang `contoh/02-cari.html` dan `contoh/02-cari.js` di folder `latihan/` (`00-pemanasan.html`, `00-pemanasan.js`) tanpa copy-paste.

**Selesai kalau:**
- [ ] Pencarian bekerja seperti contoh.

### Level 1: Tombol mode gelap

File: [`latihan/01-mode.html`](latihan/01-mode.html) dan [`latihan/01-mode.js`](latihan/01-mode.js)

Satu tombol "Mode gelap" yang menambah/menghapus class `gelap` di `body` setiap diklik (`classList.toggle`). Teks tombol berubah menjadi "Mode terang" saat mode gelap aktif, dan atribut `aria-pressed` tombol ikut berubah `true`/`false`.

**Selesai kalau:**
- [ ] Klik berulang bergantian gelap dan terang.
- [ ] `aria-pressed` sesuai keadaan (cek di Elements).

### Level 2: Filter kategori dan pencarian

File: [`latihan/02-filter.html`](latihan/02-filter.html) dan [`latihan/02-filter.js`](latihan/02-filter.js)

Katalog berisi buku dengan kategori. Ada kotak pencarian dan `select` kategori ("semua", "fiksi", "nonfiksi"). Daftar menampilkan buku yang cocok dengan **keduanya**. Simpan pilihan di satu objek `keadaan = { kata: "", kategori: "semua" }`, ubah objek itu di setiap event, lalu panggil `render()`. Kalau tidak ada yang cocok, tampilkan "Tidak ada buku yang cocok."

**Selesai kalau:**
- [ ] Pencarian dan kategori bekerja bersamaan.
- [ ] Pesan kosong muncul saat tidak ada yang cocok.

### Level 3: Keranjang pinjam

File: [`latihan/03-keranjang.html`](latihan/03-keranjang.html) dan [`latihan/03-keranjang.js`](latihan/03-keranjang.js)

Daftar buku masing-masing dengan tombol "Pinjam". Klik menambah buku ke keranjang (maksimal 3, dan buku yang sama tidak boleh dua kali). Keranjang menampilkan daftar dengan tombol "Batal" per buku. Pakai **delegasi** (satu listener untuk daftar buku, satu untuk keranjang) dan pola render. Tombol "Pinjam" buku yang sudah di keranjang menjadi `disabled`. Tampilkan pesan di elemen `aria-live` saat keranjang penuh.

**Selesai kalau:**
- [ ] Maksimal 3 buku, tidak ada yang dobel.
- [ ] Batal mengembalikan tombol Pinjam menjadi aktif.
- [ ] Hanya dua `addEventListener` di seluruh kode.

## Ringkasan

- `el.addEventListener("jenis", fungsi)`. Jenis yang sering: `click`, `input`, `change`, `submit`, `keydown`.
- `event.target` = elemen tempat kejadian. `closest` untuk naik ke induk.
- Delegasi: satu listener di induk untuk banyak anak, termasuk yang dibuat belakangan.
- Event mengubah data, lalu render ulang.

Berikutnya: [Bab 11. Form dengan JavaScript](../bab-11-form/materi.md)
