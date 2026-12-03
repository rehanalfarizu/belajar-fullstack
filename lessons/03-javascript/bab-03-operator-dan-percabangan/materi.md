# Bab 3. Operator dan Percabangan

**Tujuan.** Ubah satu aturan menjadi kondisi yang bisa diuji. Jika aturan
berubah tepat pada nilai batas, uji satu nilai sebelum batas, persis pada
batas, dan satu setelahnya.

**Bukti belajar.** Tulis satu aturan sendiri, prediksi cabang yang dipilih
untuk tiga masukan, lalu bandingkan dengan hasil program.

> Prasyarat: [Bab 2](../bab-02-variabel-dan-tipe-data/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Program menjadi berguna saat bisa **memutuskan**: kalau terlambat, hitung denda; kalau stok habis, tolak
peminjaman.

## 3.1 Operator perbandingan dan logika

Kode: `contoh/01-perbandingan.js`

```js
console.log(5 > 3, 5 >= 5, 5 < 3);
console.log(5 === 5, 5 === "5");
console.log(5 == "5");          // longgar: hindari
console.log(5 !== "5");
console.log(true && false, true || false, !true);
```

### Hasilnya

```
true true false
true false
true
true
false true false
```

| Operator | Arti |
|---|---|
| `>` `>=` `<` `<=` | lebih besar, lebih besar atau sama, dan seterusnya |
| `===` | sama, **termasuk tipenya**. `5 === "5"` adalah `false`. |
| `!==` | tidak sama (ketat) |
| `==` | sama setelah tipe "disamakan" dulu. `5 == "5"` adalah `true`. **Hindari**, aturannya penuh kejutan. Selalu pakai `===`. |
| `&&` | DAN: `true` kalau **keduanya** `true` |
| `\|\|` | ATAU: `true` kalau **salah satu** `true` |
| `!` | BUKAN: membalik |

## 3.2 `if`, `else if`, `else`

Kode: `contoh/02-if-else.js`

```js
function cekDenda(hariTerlambat) {
  if (hariTerlambat <= 0) {
    console.log(`${hariTerlambat} hari: tidak ada denda`);
  } else if (hariTerlambat <= 7) {
    console.log(`${hariTerlambat} hari: denda Rp${hariTerlambat * 1000}`);
  } else {
    console.log(`${hariTerlambat} hari: denda maksimal Rp10000, keanggotaan dibekukan`);
  }
}

cekDenda(0);
cekDenda(3);
cekDenda(12);
```

### Penjelasan kode

- `function cekDenda(hariTerlambat) { ... }` membungkus kode supaya bisa dijalankan berkali-kali dengan
  nilai berbeda. Fungsi dibahas lengkap di bab 5. Untuk sekarang: `cekDenda(3)` menjalankan isinya dengan
  `hariTerlambat` bernilai 3.
- Kondisi diperiksa **dari atas**. Begitu satu kondisi `true`, bloknya dijalankan dan sisanya dilewati.
- `else` menangkap semua yang tidak cocok dengan kondisi di atasnya.

### Hasilnya

```
0 hari: tidak ada denda
3 hari: denda Rp3000
12 hari: denda maksimal Rp10000, keanggotaan dibekukan
```

### Telusuri dengan tabel

Cara terbaik memahami percabangan adalah menelusurinya di kertas:

| `hariTerlambat` | `<= 0`? | `<= 7`? | Blok yang jalan |
|---|---|---|---|
| 0 | ya | (tidak diperiksa) | tidak ada denda |
| 3 | tidak | ya | denda 3000 |
| 12 | tidak | tidak | `else` |

## 3.3 Menggabungkan kondisi dan ternary

Kode: `contoh/03-logika.js`

```js
const punyaKartu = true;
const sedangMeminjam = 3;
const batasPinjam = 3;

const bolehPinjam = punyaKartu && sedangMeminjam < batasPinjam;
console.log("Boleh pinjam?", bolehPinjam);

const hari = "Minggu";
const libur = hari === "Sabtu" || hari === "Minggu";
console.log("Libur?", libur);

// operator ternary: pilih salah satu dari dua nilai
const status = libur ? "tutup" : "buka";
console.log(`Hari ${hari} perpustakaan ${status}`);
```

### Hasilnya

```
Boleh pinjam? false
Libur? true
Hari Minggu perpustakaan tutup
```

- Hasil perbandingan bisa disimpan di variabel boolean dengan nama yang jelas (`bolehPinjam`, `libur`).
  Kode yang memakainya jadi mudah dibaca: `if (bolehPinjam)`.
- `kondisi ? nilaiJikaTrue : nilaiJikaFalse` (*ternary*) untuk memilih satu dari dua **nilai**. Untuk
  memilih tindakan yang panjang, tetap pakai `if`.

## 3.4 `switch`

Kode: `contoh/04-switch.js`

```js
function labelKategori(kode) {
  switch (kode) {
    case "F":
      return "Fiksi";
    case "N":
      return "Nonfiksi";
    case "R":
      return "Referensi (baca di tempat)";
    default:
      return "Kategori tidak dikenal";
  }
}

console.log(labelKategori("F"));
console.log(labelKategori("R"));
console.log(labelKategori("X"));
```

### Hasilnya

```
Fiksi
Referensi (baca di tempat)
Kategori tidak dikenal
```

`switch` cocok untuk membandingkan **satu nilai** dengan banyak kemungkinan yang pasti. `return` langsung
keluar dari fungsi. Kalau `switch` tidak berada di fungsi, setiap `case` harus diakhiri `break`, atau
eksekusi "jatuh" ke `case` berikutnya.

## Kesalahan umum

- `=` (mengisi) di dalam `if`, padahal maksudnya `===` (membandingkan).
- Memakai `==`.
- Urutan `else if` salah: kondisi yang lebih umum di atas menelan kondisi yang lebih khusus.
- Lupa batas: `< 7` atau `<= 7`? Uji selalu nilai di batasnya (0, 7, 8).
- `if (nilai > 0 < 10)`: tidak bisa ditulis seperti matematika. Tulis `nilai > 0 && nilai < 10`.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

- File `.js` tanpa pasangan `.html` dijalankan dengan Node dari folder repo, misalnya `node lessons/03-javascript/bab-03-operator-dan-percabangan/latihan/01-....js`. Di bagian bawah file ada **uji otomatis**: kerjakan sampai semua baris menampilkan `LULUS`. Jangan ubah bagian uji.
- File `.html` dibuka dengan **Open with Live Server**, dan JavaScript-nya ditulis di file `.js` dengan nama yang sama.
- Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.js`](latihan/00-pemanasan.js)

Ketik ulang `contoh/02-if-else.js`. Tambahkan pemanggilan untuk 7 dan 8, tebak dulu hasilnya.

**Selesai kalau:**
- [ ] Tebakan untuk 7 dan 8 benar.

### Level 1: Status stok

File: [`latihan/01-status-stok.js`](latihan/01-status-stok.js)

Lengkapi fungsi `statusStok(stok)`: kembalikan `"habis"` kalau stok 0, `"tinggal sedikit"` kalau 1 sampai 3, dan `"tersedia"` kalau lebih dari 3.

Jalankan: `node lessons/03-javascript/bab-03-operator-dan-percabangan/latihan/01-status-stok.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 2: Boleh pinjam?

File: [`latihan/02-boleh-pinjam.js`](latihan/02-boleh-pinjam.js)

Lengkapi `bolehPinjam(punyaKartu, sedangDipinjam, punyaDenda)`. Aturan: harus punya kartu, sedang meminjam kurang dari 3 buku, dan tidak punya denda. Kembalikan `true` atau `false`. Usahakan cukup **satu baris** `return`.

Jalankan: `node lessons/03-javascript/bab-03-operator-dan-percabangan/latihan/02-boleh-pinjam.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 3: Hitung denda dengan aturan bertingkat

File: [`latihan/03-denda.js`](latihan/03-denda.js)

Lengkapi `hitungDenda(hariTerlambat, jenisAnggota)`. Aturan:

- Terlambat 0 hari atau kurang: denda 0.
- Mahasiswa: Rp1.000 per hari. Dosen: Rp500 per hari.
- Denda maksimal Rp20.000 untuk siapa pun.
- Jenis anggota selain `"mahasiswa"` dan `"dosen"`: kembalikan `null`.

Tulis dulu tabel telusur di `jawaban.md` untuk semua kasus uji, baru tulis kode.

Jalankan: `node lessons/03-javascript/bab-03-operator-dan-percabangan/latihan/03-denda.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

## Ringkasan

- Selalu `===` dan `!==`.
- `&&`, `||`, `!` untuk menggabungkan kondisi.
- `if` / `else if` / `else` diperiksa dari atas. Telusuri dengan tabel dan uji nilai batas.
- Ternary untuk memilih nilai, `switch` untuk satu nilai dengan banyak kemungkinan pasti.

Latihan tambahan: [modul logika](../../../labs/programming/logika/README.md) soal 01 dan 03.

Berikutnya: [Bab 4. Perulangan](../bab-04-perulangan/materi.md)
