# Bab 15. Modul dan Class

> Prasyarat: [Bab 14](../bab-14-error-dan-debugging/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Program sungguhan berisi ratusan fungsi. Kalau semuanya di satu file, mencari apa pun menjadi sulit. Bab
terakhir ini tentang **merapikan**: memecah kode menjadi modul, dan mengelompokkan data beserta perilakunya
dengan class.

## 15.1 Modul: `export` dan `import`

Kode: `contoh/format.mjs` dan `contoh/01-modul.mjs`

```js
export function formatRupiah(n) {
  return "Rp" + n.toLocaleString("id-ID");
}

export const DENDA_PER_HARI = 1000;
```

```js
import { formatRupiah, DENDA_PER_HARI } from "./format.mjs";

const hari = 4;
console.log("Denda:", formatRupiah(hari * DENDA_PER_HARI));
```

### Hasilnya (`node contoh/01-modul.mjs`)

```
Denda: Rp4.000
```

| Kode | Arti |
|---|---|
| `export function ...` / `export const ...` | Izinkan file lain memakainya. Yang tidak di-`export` tetap pribadi di file itu. |
| `import { a, b } from "./format.mjs"` | Ambil dari file lain. Path relatif wajib diawali `./` atau `../`, dan dengan ekstensi. |
| `.mjs` | Ekstensi yang memberi tahu Node bahwa file ini memakai `import`/`export`. Di proyek Node, biasanya diganti dengan `"type": "module"` di `package.json` (Kelas Node). |

### Di browser

Kode: `contoh/03-modul.html` dan `contoh/03-modul-browser.mjs`

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Modul di Browser</title>
  <script type="module" src="03-modul-browser.mjs"></script>
</head>
<body>
  <p id="hasil"></p>
</body>
</html>
```

`<script type="module">` mengaktifkan `import` di browser. Script modul otomatis berjalan seperti `defer`.
Hanya bekerja lewat Live Server, tidak lewat `file:///`.

Hasil di browser: "Total: Rp125.000".

Cara memecah: kelompokkan berdasarkan **tugas**. Misalnya `data.js` (ambil dan simpan data), `logika.js`
(perhitungan murni yang bisa diuji Node), `tampilan.js` (DOM), dan `main.js` (menyambungkan semuanya).

## 15.2 Class

Kode: `contoh/02-class.mjs`

```js
class Buku {
  #stok;                                   // properti privat: hanya bisa diakses di dalam class

  constructor(judul, stok) {
    this.judul = judul;
    this.#stok = stok;
  }

  get tersedia() {
    return this.#stok > 0;
  }

  pinjam() {
    if (!this.tersedia) {
      throw new Error(`${this.judul} sedang habis`);
    }
    this.#stok -= 1;
  }
}

const sapiens = new Buku("Sapiens", 1);
console.log(sapiens.judul, sapiens.tersedia);
sapiens.pinjam();
console.log(sapiens.tersedia);

try {
  sapiens.pinjam();
} catch (error) {
  console.log(error.message);
}

console.log(sapiens.stok);              // undefined: #stok tidak terlihat dari luar
```

### Hasilnya

```
Sapiens true
false
Sapiens sedang habis
undefined
```

| Kode | Arti |
|---|---|
| `class Buku { ... }` | Cetakan untuk membuat banyak objek sejenis |
| `constructor(judul, stok)` | Dijalankan saat `new Buku(...)`. Mengisi properti awal. |
| `this.judul` | Properti objek yang sedang dibuat |
| `#stok` | Properti **privat**: hanya bisa diubah lewat method class. Tidak ada yang bisa membuat stok menjadi -5 dari luar. |
| `get tersedia()` | Dibaca seperti properti (`sapiens.tersedia`, tanpa kurung), tapi dihitung |
| `pinjam()` | Method: perilaku yang menjaga aturannya sendiri |

### Class atau fungsi biasa?

Untuk data yang hanya disimpan dan ditampilkan, objek biasa + fungsi (bab 7) sudah cukup, dan lebih
sederhana. Class berguna saat data punya **aturan yang harus dijaga** (stok tidak boleh negatif, saldo
tidak boleh diubah langsung). Kamu akan sering membaca class di library dan di backend, jadi kenali
bentuknya.

## Kesalahan umum

- Lupa `export`, lalu `import` gagal dengan `does not provide an export named ...`.
- Path `import` tanpa `./` atau tanpa ekstensi.
- Membuka halaman modul dengan klik dua kali: diblokir browser.
- Lupa `new` saat membuat objek dari class.
- Membuat class untuk segalanya.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

- File `.js` tanpa pasangan `.html` dijalankan dengan Node dari folder repo, misalnya `node level-1-dasar-web/kelas-javascript/bab-15-modul-dan-class/latihan/01-....js`. Di bagian bawah file ada **uji otomatis**: kerjakan sampai semua baris menampilkan `LULUS`. Jangan ubah bagian uji.
- File `.html` dibuka dengan **Open with Live Server**, dan JavaScript-nya ditulis di file `.js` dengan nama yang sama.
- Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.mjs`](latihan/00-pemanasan.mjs)

Ketik ulang `contoh/02-class.mjs` dan jalankan dengan Node.

**Selesai kalau:**
- [ ] Output sama dengan contoh.

### Level 1: Pecah menjadi modul

File: [`latihan/01-main.mjs`](latihan/01-main.mjs)

File `01-logika.mjs` di folder latihan masih kosong. Pindahkan fungsi `hitungDenda` dan `formatRupiah` dari file ini ke `01-logika.mjs`, beri `export`, lalu `import` keduanya di sini. Uji di bawah harus tetap lulus.

Jalankan: `node level-1-dasar-web/kelas-javascript/bab-15-modul-dan-class/latihan/01-main.mjs`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 2: Class Rekening

File: [`latihan/02-rekening.mjs`](latihan/02-rekening.mjs)

Buat class `Rekening` dengan saldo privat `#saldo` (awal dari constructor, default 0), method `setor(n)` dan `tarik(n)` yang melempar `Error("Nominal harus positif")` untuk n ≤ 0 dan `Error("Saldo tidak cukup")` kalau saldo kurang, getter `saldo`, dan method `riwayat()` yang mengembalikan **salinan** array riwayat `{ jenis, nominal }`.

Jalankan: `node level-1-dasar-web/kelas-javascript/bab-15-modul-dan-class/latihan/02-rekening.mjs`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 3: Rapikan aplikasi bab 12

File: [`latihan/03-README.md`](latihan/03-README.md)

Ambil aplikasi daftar bacaan dari latihan bab 12 Level 2. Pecah menjadi folder `03-bacaan/` berisi `index.html`, `data.mjs` (muat/simpan localStorage), `logika.mjs` (tambah, ubah status, hapus, ringkasan, semuanya fungsi murni yang menerima array dan mengembalikan array baru), `tampilan.mjs` (render), dan `main.mjs` (event). Tulis satu file `logika.uji.mjs` yang menguji `logika.mjs` dengan Node memakai fungsi `uji` seperti di latihan ini. Tulis di file ini (`03-README.md`) penjelasan isi setiap file dalam satu kalimat.

**Selesai kalau:**
- [ ] Aplikasi bekerja sama seperti sebelumnya.
- [ ] `logika.mjs` tidak menyentuh `document` atau `localStorage`.
- [ ] `node .../logika.uji.mjs` semua LULUS.

## Ringkasan

- `export` / `import` untuk memecah kode per tugas. Di browser: `<script type="module">`.
- `class` dengan `constructor`, method, getter, dan properti privat `#`.
- Pisahkan logika murni dari DOM, supaya logikanya bisa diuji.

Berikutnya: [Bab 16. Proyek: perpustakaan interaktif](../bab-16-proyek-perpustakaan/materi.md)
