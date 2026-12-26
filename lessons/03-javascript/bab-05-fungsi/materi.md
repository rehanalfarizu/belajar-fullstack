# Bab 5. Fungsi

**Tujuan.** Tentukan masukan, keluaran, dan batas tanggung jawab sebuah
fungsi sebelum menulis kode. Panggil fungsi dua kali dengan data berbeda.

**Bukti belajar.** Tunjukkan satu nilai yang diteruskan dengan `return`
ke bagian lain program. Jelaskan cara memeriksanya tanpa mengandalkan
teks yang dicetak ke terminal.

> Prasyarat: [Bab 4](../bab-04-perulangan/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

**Fungsi** adalah kumpulan langkah yang diberi nama, supaya bisa dipakai berkali-kali dengan masukan
berbeda. Seperti resep: tulis sekali, masak berkali-kali dengan bahan yang berbeda.

## 5.1 Membuat dan memanggil fungsi

Kode: `contoh/01-fungsi.js`

```js
function hitungDenda(hari, tarif) {
  const denda = hari * tarif;
  return denda;
}

const dendaSari = hitungDenda(3, 1000);
const dendaDodi = hitungDenda(10, 500);

console.log(dendaSari, dendaDodi);
console.log(hitungDenda(2, 1000) + hitungDenda(1, 1000));
```

### Penjelasan kode

| Bagian | Arti |
|---|---|
| `function hitungDenda(hari, tarif)` | Membuat fungsi bernama `hitungDenda` dengan dua **parameter**: nama untuk nilai yang akan diterima |
| `return denda;` | Mengembalikan hasil ke pemanggil, lalu fungsi **berhenti** |
| `hitungDenda(3, 1000)` | **Memanggil** fungsi dengan **argumen** 3 dan 1000. Di dalam fungsi, `hari` = 3 dan `tarif` = 1000. |
| `const dendaSari = hitungDenda(...)` | Hasil `return` disimpan di variabel |

### Hasilnya

```
3000 5000
3000
```

Hasil fungsi bisa langsung dipakai dalam perhitungan, seperti baris terakhir.

## 5.2 `return` berbeda dengan `console.log`

Kode: `contoh/02-return-vs-log.js`

```js
function tambahLog(a, b) {
  console.log(a + b);
}

function tambahReturn(a, b) {
  return a + b;
}

const x = tambahLog(2, 3);
const y = tambahReturn(2, 3);
console.log("x =", x);
console.log("y =", y);
```

### Hasilnya

```
5
x = undefined
y = 5
```

`tambahLog` hanya **mencetak** 5 ke layar, lalu tidak mengembalikan apa-apa, sehingga `x` bernilai
`undefined`. `tambahReturn` **mengembalikan** 5 sehingga bisa disimpan dan dipakai lagi.

Ini kesalahan paling sering pada pemula. Aturannya: fungsi yang menghitung sesuatu harus `return`.
`console.log` hanya untuk melihat, bukan untuk menyerahkan hasil. Semua uji otomatis di latihan memeriksa
hasil `return`.

## 5.3 Arrow function dan parameter bawaan

Kode: `contoh/03-arrow-default.js`

```js
// arrow function: cara singkat menulis fungsi
const kuadrat = (n) => n * n;

// nilai bawaan parameter
const sapa = (nama = "Tamu") => `Halo, ${nama}!`;

console.log(kuadrat(4));
console.log(sapa("Sari"));
console.log(sapa());
```

### Hasilnya

```
16
Halo, Sari!
Halo, Tamu!
```

| Bentuk | Sama dengan |
|---|---|
| `const kuadrat = (n) => n * n;` | `function kuadrat(n) { return n * n; }` |
| `(a, b) => { const c = a + b; return c; }` | Kalau isinya lebih dari satu baris, pakai `{ }` dan `return` |
| `(nama = "Tamu") =>` | Kalau argumen tidak diberikan, `nama` bernilai `"Tamu"` |

Arrow function akan sering dipakai di bab 6 (`map`, `filter`) dan bab 10 (event).

## 5.4 Scope: di mana variabel terlihat

Kode: `contoh/04-scope.js`

```js
const kampus = "Amikom";         // global: terlihat di mana-mana

function cetak() {
  const ruang = "Lantai 2";      // lokal: hanya di dalam fungsi ini
  console.log(kampus, ruang);
}

cetak();
console.log(typeof ruang);      // ruang tidak dikenal di luar
```

### Hasilnya

```
Amikom Lantai 2
undefined
```

Variabel yang dibuat di dalam `{ }` (fungsi, `if`, `for`) hanya ada di dalam kurung kurawal itu. Ini hal
yang baik: fungsi tidak saling mengganggu variabel fungsi lain.

Contoh memakai `typeof ruang` supaya program tidak berhenti. Kalau kamu menulis `console.log(ruang)` di luar fungsi,
hasilnya `ReferenceError: ruang is not defined`.

## 5.5 Fungsi sebagai nilai

Fungsi bisa diperlakukan seperti angka atau teks: disimpan di variabel, dikirim ke fungsi lain, dan dikembalikan
dengan `return`.

Kode: `contoh/05-fungsi-sebagai-nilai.js`

```js
// fungsi disimpan di variabel, lalu dikirim sebagai argumen
const beriTanda = (teks) => `${teks}!`;

function pakaiDuaKali(teks, aksi) {
  return aksi(aksi(teks));
}

console.log(pakaiDuaKali("Halo", beriTanda));

// fungsi yang mengembalikan fungsi baru
function buatPenyapa(salam) {
  return (nama) => `${salam}, ${nama}`;
}

const sapaPagi = buatPenyapa("Selamat pagi");
const sapaMalam = buatPenyapa("Selamat malam");
console.log(sapaPagi("Sari"));
console.log(sapaMalam("Dodi"));
```

### Hasilnya

```
Halo!!
Selamat pagi, Sari
Selamat malam, Dodi
```

**Mengirim fungsi.** `beriTanda` dikirim **tanpa** tanda kurung, karena yang dikirim adalah fungsinya, bukan hasilnya:

| Penulisan | Artinya |
|---|---|
| `beriTanda` | fungsinya sendiri, belum dijalankan |
| `beriTanda("Halo")` | hasil menjalankan fungsinya, yaitu `"Halo!"` |

`pakaiDuaKali` menerima fungsi itu dengan nama `aksi`, lalu memutuskan kapan menjalankannya. Fungsi yang dikirim
seperti ini disebut ***callback***. Kamu akan memakainya terus di bab 6 (`map`, `filter`) dan bab 10 (event).

**Mengembalikan fungsi.** `buatPenyapa("Selamat pagi")` menghasilkan fungsi baru yang masih menunggu `nama`.
`buatPenyapa` sudah selesai, tetapi fungsi baru itu tetap ingat isi `salam`. Kemampuan mengingat variabel dari tempat
fungsi dibuat disebut ***closure***. `sapaPagi` dan `sapaMalam` punya ingatan masing-masing.

## Fungsi yang baik

1. **Satu fungsi, satu tugas.** `hitungDenda` menghitung, tidak sekaligus mencetak dan menyimpan.
2. **Nama berupa kata kerja** yang menjelaskan hasilnya: `hitungTotal`, `cariBuku`, `apakahTerlambat`
   (yang terakhir mengembalikan `true`/`false`).
3. **Masukan lewat parameter, keluaran lewat `return`.** Hindari mengubah variabel di luar fungsi.
   Fungsi seperti ini mudah diuji: masukan sama, hasil selalu sama.

## Kesalahan umum

- Lupa `return`, lalu hasilnya `undefined`.
- Kode setelah `return` di blok yang sama tidak pernah jalan.
- Mendefinisikan fungsi tapi lupa memanggilnya.
- Urutan argumen tertukar: `hitungDenda(1000, 3)`.
- Fungsi raksasa 80 baris yang mengerjakan lima hal.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

- File `.js` tanpa pasangan `.html` dijalankan dengan Node dari folder repo, misalnya `node lessons/03-javascript/bab-05-fungsi/latihan/01-....js`. Di bagian bawah file ada **uji otomatis**: kerjakan sampai semua baris menampilkan `LULUS`. Jangan ubah bagian uji.
- File `.html` dibuka dengan **Open with Live Server**, dan JavaScript-nya ditulis di file `.js` dengan nama yang sama.
- Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.js`](latihan/00-pemanasan.js)

Ketik ulang `contoh/02-return-vs-log.js`. Tulis di `jawaban.md` dengan kata sendiri kenapa `x` bernilai `undefined`.

**Selesai kalau:**
- [ ] Penjelasan ditulis.

### Level 1: Konversi suhu

File: [`latihan/01-suhu.js`](latihan/01-suhu.js)

Buat dua fungsi: `celsiusKeFahrenheit(c)` (rumus c × 9 / 5 + 32) dengan `function`, dan `fahrenheitKeCelsius(f)` (rumus (f − 32) × 5 / 9) dengan arrow function.

Jalankan: `node lessons/03-javascript/bab-05-fungsi/latihan/01-suhu.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 2: Fungsi memakai fungsi

File: [`latihan/02-tagihan.js`](latihan/02-tagihan.js)

Buat tiga fungsi kecil, lalu satu fungsi yang memakai ketiganya:

- `subtotal(harga, jumlah)`
- `diskon(nilai, persen)` mengembalikan **besar** potongannya
- `pajak(nilai)` mengembalikan 11% dari nilai
- `totalTagihan(harga, jumlah, persenDiskon = 0)`: subtotal, dikurangi diskon, lalu ditambah pajak dari nilai setelah diskon. Bulatkan hasil akhir dengan `Math.round`.

Jalankan: `node lessons/03-javascript/bab-05-fungsi/latihan/02-tagihan.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 3: Fungsi sebagai nilai

File: [`latihan/03-ulangi.js`](latihan/03-ulangi.js)

Di JavaScript, fungsi adalah nilai: bisa disimpan di variabel dan dikirim sebagai argumen.

1. Lengkapi `ulangi(n, aksi)` yang memanggil fungsi `aksi(i)` untuk i dari 1 sampai n, dan mengembalikan array berisi semua hasilnya.
2. Lengkapi `buatPengali(faktor)` yang **mengembalikan fungsi baru**: fungsi itu menerima angka dan mengembalikan angka × faktor.

Tulis di `jawaban.md` bagaimana fungsi yang dikembalikan `buatPengali` masih "ingat" nilai `faktor` (cari kata kunci: *closure*).

Jalankan: `node lessons/03-javascript/bab-05-fungsi/latihan/03-ulangi.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

## Ringkasan

- `function nama(parameter) { return hasil; }`, dipanggil dengan `nama(argumen)`.
- `return` menyerahkan hasil, `console.log` hanya mencetak.
- Fungsi bisa dikirim ke fungsi lain (*callback*) dan bisa mengingat variabel tempatnya dibuat (*closure*).
- Arrow function `(x) => ...` untuk fungsi singkat. Variabel di dalam `{ }` tidak terlihat di luar.

Berikutnya: [Bab 6. Array](../bab-06-array/materi.md)
