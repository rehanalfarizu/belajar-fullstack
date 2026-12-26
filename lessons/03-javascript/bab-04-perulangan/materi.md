# Bab 4. Perulangan

**Tujuan.** Telusuri satu putaran sebelum menjalankan kode. Untuk tiap
putaran, catat nilai yang dibaca, kondisi, keadaan setelah perubahan,
dan alasan perulangan berhenti.

**Bukti belajar.** Dari `04-for-of-break.js`, tulis judul mana yang
masih diperiksa setelah bertemu judul berawalan `Negeri`. Ubah data
sehingga judul itu berada di urutan pertama, lalu uji prediksi baru.

> Prasyarat: [Bab 3](../bab-03-operator-dan-percabangan/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Komputer hebat dalam satu hal: mengulang tanpa bosan. Menjumlah 10.000 transaksi, memeriksa setiap buku,
mencetak setiap baris tabel.

## 4.1 `for`

Kode: `contoh/01-for.js`

```js
for (let i = 1; i <= 5; i++) {
  console.log(`Rak nomor ${i}`);
}
```

### Penjelasan kode

`for (awal; syarat; langkah) { isi }`

| Bagian | Di contoh | Kapan dijalankan |
|---|---|---|
| awal | `let i = 1` | Sekali, sebelum perulangan mulai |
| syarat | `i <= 5` | Sebelum **setiap** putaran. Kalau `false`, perulangan selesai. |
| isi | `console.log(...)` | Setiap putaran |
| langkah | `i++` (sama dengan `i = i + 1`) | Setelah setiap putaran |

### Hasilnya

```
Rak nomor 1
Rak nomor 2
Rak nomor 3
Rak nomor 4
Rak nomor 5
```

### Tabel telusur

| Putaran | `i` | `i <= 5`? | Dicetak |
|---|---|---|---|
| 1 | 1 | ya | Rak nomor 1 |
| 2 | 2 | ya | Rak nomor 2 |
| ... | ... | ... | ... |
| 5 | 5 | ya | Rak nomor 5 |
| - | 6 | **tidak** | (selesai) |

Biasakan menelusuri perulangan di kertas seperti ini. Hampir semua bug perulangan adalah salah satu putaran
terlalu banyak atau terlalu sedikit (*off-by-one*).

## 4.2 Pola akumulator

Kode: `contoh/02-akumulator.js`

```js
// menjumlahkan 1 sampai 10
let total = 0;
for (let angka = 1; angka <= 10; angka++) {
  total = total + angka;
}
console.log("Total:", total);

// menghitung berapa angka genap dari 1 sampai 10
let jumlahGenap = 0;
for (let angka = 1; angka <= 10; angka++) {
  if (angka % 2 === 0) {
    jumlahGenap++;
  }
}
console.log("Jumlah genap:", jumlahGenap);
```

### Hasilnya

```
Total: 55
Jumlah genap: 5
```

**Akumulator** adalah variabel yang dibuat **di luar** perulangan dan diperbarui **di dalamnya**: total,
jumlah, nilai terbesar. Pola ini muncul di hampir setiap program.

`%` adalah sisa bagi: `7 % 2` = 1, `8 % 2` = 0. Angka genap adalah angka yang sisa baginya dengan 2 adalah 0.

## 4.3 `while`: ulang selama syarat terpenuhi

Kode: `contoh/03-while.js`

```js
// tabungan 100000, tambah 10% per bulan: kapan mencapai 150000?
let saldo = 100000;
let bulan = 0;

while (saldo < 150000) {
  saldo = saldo * 1.1;
  bulan++;
}

console.log(`Bulan ke-${bulan}, saldo ${Math.round(saldo)}`);
```

### Hasilnya

```
Bulan ke-5, saldo 161051
```

`while` dipakai kalau **jumlah putaran belum diketahui**. Pastikan sesuatu di dalamnya mengubah syarat
(di sini `saldo` terus naik). Kalau tidak, perulangan tidak pernah berhenti (*infinite loop*) dan program
macet. Di terminal hentikan dengan `Ctrl+C`, di browser tutup tab-nya.

## 4.4 `for...of`, `break`, dan `continue`

Kode: `contoh/04-for-of-break.js`

```js
const judul = ["Laskar Pelangi", "Bumi Manusia", "Negeri 5 Menara", "Ronggeng Dukuh Paruk"];

for (const j of judul) {
  console.log(j);
}

// berhenti saat ketemu
for (const j of judul) {
  if (j.startsWith("Negeri")) {
    console.log("Ketemu:", j);
    break;
  }
  console.log("Bukan:", j);
}
```

### Hasilnya

```
Laskar Pelangi
Bumi Manusia
Negeri 5 Menara
Ronggeng Dukuh Paruk
Bukan: Laskar Pelangi
Bukan: Bumi Manusia
Ketemu: Negeri 5 Menara
```

- `for (const j of judul)` mengambil setiap isi array satu per satu (array dibahas di bab 6). Lebih jelas
  daripada `for` dengan indeks kalau tidak butuh nomornya.
- `j.startsWith("Negeri")` bernilai `true` kalau teksnya diawali `Negeri`.
- `break` keluar dari perulangan saat itu juga. Judul keempat tidak pernah diperiksa.

`continue` hanya melewati **satu putaran**, lalu perulangan tetap berjalan:

Kode: `contoh/05-continue.js`

```js
for (const stok of [3, 0, 5]) {
  if (stok === 0) continue;
  console.log("Tersedia:", stok);
}
console.log("Selesai");
```

### Hasilnya

```
Tersedia: 3
Tersedia: 5
Selesai
```

## Kesalahan umum

- `i < 5` padahal maksudnya `i <= 5`, atau sebaliknya.
- Membuat akumulator **di dalam** perulangan, sehingga direset setiap putaran.
- `while` yang syaratnya tidak pernah berubah.
- Memakai `for` dengan indeks padahal `for...of` cukup.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

- File `.js` tanpa pasangan `.html` dijalankan dengan Node dari folder repo, misalnya `node lessons/03-javascript/bab-04-perulangan/latihan/01-....js`. Di bagian bawah file ada **uji otomatis**: kerjakan sampai semua baris menampilkan `LULUS`. Jangan ubah bagian uji.
- File `.html` dibuka dengan **Open with Live Server**, dan JavaScript-nya ditulis di file `.js` dengan nama yang sama.
- Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.js`](latihan/00-pemanasan.js)

Ketik ulang `contoh/02-akumulator.js`, lalu ubah supaya menjumlah angka **ganjil** dari 1 sampai 99.

**Selesai kalau:**
- [ ] Hasilnya 2500. Kamu bisa menjelaskan kenapa.

### Level 1: Jumlah dari 1 sampai n

File: [`latihan/01-jumlah.js`](latihan/01-jumlah.js)

Lengkapi `jumlahSampai(n)` yang mengembalikan 1 + 2 + ... + n memakai `for`. Kalau n kurang dari 1, kembalikan 0.

Jalankan: `node lessons/03-javascript/bab-04-perulangan/latihan/01-jumlah.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 2: Jadwal angsuran

File: [`latihan/02-angsuran.js`](latihan/02-angsuran.js)

Lengkapi `jadwalAngsuran(utang, angsuran)` yang mengembalikan **array** sisa utang setelah setiap pembayaran, sampai lunas. Sisa tidak boleh negatif. Contoh: utang 100, angsuran 30 → `[70, 40, 10, 0]`. Petunjuk: buat array kosong `const hasil = [];`, lalu tambahkan isi dengan `hasil.push(nilai)`. Pakai `while`.

Jalankan: `node lessons/03-javascript/bab-04-perulangan/latihan/02-angsuran.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 3: Pola dan bilangan prima

File: [`latihan/03-prima.js`](latihan/03-prima.js)

1. Lengkapi `apakahPrima(n)`: `true` kalau n bilangan prima (hanya habis dibagi 1 dan dirinya sendiri, n ≥ 2). Cukup periksa pembagi dari 2 sampai akar n (`Math.sqrt`). Tulis di `jawaban.md` kenapa cukup sampai akar n.
2. Lengkapi `primaSampai(n)` yang mengembalikan array semua bilangan prima dari 2 sampai n, memakai `apakahPrima`.

Jalankan: `node lessons/03-javascript/bab-04-perulangan/latihan/03-prima.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

## Ringkasan

- `for` kalau jumlah putaran jelas, `while` kalau tergantung kondisi, `for...of` untuk setiap isi array.
- Pola akumulator: variabel di luar, diperbarui di dalam.
- Telusuri dengan tabel. Uji putaran pertama dan terakhir.

Latihan tambahan: [modul logika](../../../labs/programming/logika/README.md) soal 02 dan 04.

Berikutnya: [Bab 5. Fungsi](../bab-05-fungsi/materi.md)
