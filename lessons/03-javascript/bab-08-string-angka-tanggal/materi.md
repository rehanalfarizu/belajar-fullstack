# Bab 8. String, Angka, dan Tanggal

**Tujuan.** Rapikan teks dari pengguna, tampilkan uang dalam format Indonesia, dan hitung selisih hari.

**Bukti belajar.** Tebak hasil satu baris dari setiap contoh sebelum menjalankannya, lalu jelaskan satu
tebakan yang salah.

> Prasyarat: [Bab 7](../bab-07-objek/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Tiga jenis data yang paling sering muncul di aplikasi nyata: teks dari isian pengguna, uang, dan tanggal.
Masing-masing punya jebakannya sendiri.

## 8.1 Method string

Kode: `contoh/01-string.js`

```js
const judul = "  Laskar Pelangi  ";

console.log(`[${judul.trim()}]`);
console.log(judul.trim().toUpperCase());
console.log(judul.trim().length);
console.log("Laskar Pelangi".includes("Pelangi"));
console.log("Laskar Pelangi".startsWith("las"));
console.log("Laskar Pelangi".toLowerCase().startsWith("las"));
console.log("Laskar Pelangi".split(" "));
console.log(["2026", "11", "26"].join("-"));
console.log("Laskar Pelangi".slice(0, 6));
console.log("22.11.4567".replaceAll(".", ""));
```

### Hasilnya

```
[Laskar Pelangi]
LASKAR PELANGI
14
true
false
true
[ 'Laskar', 'Pelangi' ]
2026-11-26
Laskar
22114567
```

| Method | Arti |
|---|---|
| `trim()` | Buang spasi di awal dan akhir. **Selalu** untuk isian pengguna. |
| `toUpperCase()` / `toLowerCase()` | Huruf besar / kecil |
| `includes`, `startsWith`, `endsWith` | Mengandung / diawali / diakhiri. **Membedakan** huruf besar-kecil. |
| `split(pemisah)` | Pecah menjadi array di setiap pemisah. Dua spasi berurutan menghasilkan teks kosong di antaranya. |
| `join(penyambung)` | Kebalikan: gabung array menjadi string |
| `slice(awal, akhir)` | Ambil dari posisi `awal` sampai **sebelum** `akhir`. Posisi dimulai dari 0, jadi `slice(0, 6)` mengambil posisi 0 sampai 5. |
| `replaceAll(a, b)` | Ganti semua `a` dengan `b` |

Untuk pencarian yang tidak membedakan huruf besar-kecil, ubah **keduanya** ke huruf kecil dulu, seperti
baris ke-6. String tidak pernah berubah: setiap method menghasilkan string baru.

## 8.2 Angka dan uang

Kode: `contoh/02-angka.js`

```js
console.log(0.1 + 0.2);
console.log((0.1 + 0.2).toFixed(2));
console.log(Math.round(2.5), Math.floor(2.9), Math.ceil(2.1));
console.log(Math.max(3, 9, 4), Math.min(3, 9, 4));
console.log(Number.isNaN(Number("abc")));

const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
console.log(rupiah.format(1250000));
console.log((1250000).toLocaleString("id-ID"));
```

### Hasilnya

```
0.30000000000000004
0.30
3 2 3
9 3
true
Rp 1.250.000
1.250.000
```

- `0.1 + 0.2` bukan `0.3`. Komputer menyimpan desimal dalam bentuk biner yang tidak selalu tepat. Untuk
  tampilan, bulatkan dengan `toFixed`. Hasil `toFixed` berupa **teks**, jadi pakai di langkah terakhir, bukan sebelum
  dihitung lagi. Untuk uang, simpan dalam **satuan terkecil** (Rupiah tidak punya
  sen, jadi bilangan bulat sudah aman).
- `Math.round` membulatkan ke terdekat, `floor` ke bawah, `ceil` ke atas.
- `Intl.NumberFormat("id-ID", ...)` memformat sesuai kebiasaan Indonesia: titik untuk ribuan. Spasi antara
  "Rp" dan angka di hasilnya adalah spasi khusus yang tidak bisa dipisah ke baris lain.

## 8.3 Tanggal

Kode: `contoh/03-tanggal.js`

```js
const pinjam = new Date(2026, 10, 26);          // bulan mulai dari 0: 10 = November
console.log(pinjam.getFullYear(), pinjam.getMonth(), pinjam.getDate());

const jatuhTempo = new Date(pinjam);
jatuhTempo.setDate(jatuhTempo.getDate() + 7);    // tambah 7 hari, otomatis ganti bulan
console.log(jatuhTempo.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }));

const kembali = new Date(2026, 11, 8);
const selisihMs = kembali - jatuhTempo;
const hariTerlambat = Math.round(selisihMs / (1000 * 60 * 60 * 24));
console.log("Terlambat", hariTerlambat, "hari");
```

### Hasilnya

```
2026 10 26
3 Desember 2026
Terlambat 5 hari
```

| Kode | Arti |
|---|---|
| `new Date(2026, 10, 26)` | 26 **November** 2026. Bulan dimulai dari 0 (Januari = 0). Jebakan klasik. |
| `setDate(getDate() + 7)` | Tambah hari. Kalau melewati akhir bulan, bulan otomatis berganti. |
| `toLocaleDateString("id-ID", ...)` | Format tanggal Indonesia |
| `tanggalB - tanggalA` | Selisih dalam **milidetik**. Bagi dengan 1000 × 60 × 60 × 24 untuk hari. |

Tanggal dan zona waktu adalah salah satu bagian tersulit di pemrograman. Untuk proyek besar biasanya
dipakai library, tapi dasar di atas cukup untuk sebagian besar kebutuhan.

## Kesalahan umum

- Membandingkan isian pengguna tanpa `trim()` dan tanpa menyamakan huruf.
- Membandingkan desimal dengan `===`: `0.1 + 0.2 === 0.3` adalah `false`.
- Lupa bulan dimulai dari 0.
- Membuat format Rupiah sendiri dengan perulangan, padahal ada `Intl.NumberFormat`.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

- File `.js` tanpa pasangan `.html` dijalankan dengan Node dari folder repo, misalnya `node lessons/03-javascript/bab-08-string-angka-tanggal/latihan/01-....js`. Di bagian bawah file ada **uji otomatis**: kerjakan sampai semua baris menampilkan `LULUS`. Jangan ubah bagian uji.
- File `.html` dibuka dengan **Open with Live Server**, dan JavaScript-nya ditulis di file `.js` dengan nama yang sama.
- Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.js`](latihan/00-pemanasan.js)

Ketik ulang `contoh/03-tanggal.js`, lalu ganti tanggal pinjam menjadi 28 Desember 2026 dan lihat jatuh temponya pindah tahun.

**Selesai kalau:**
- [ ] Jatuh tempo 4 Januari 2027.

### Level 1: Rapikan isian

File: [`latihan/01-isian.js`](latihan/01-isian.js)

Lengkapi `rapikanNama(teks)`: buang spasi di awal dan akhir, ganti spasi berlebih di tengah menjadi satu (petunjuk: `split(" ")` lalu `filter` yang tidak kosong, lalu `join`), dan jadikan setiap kata diawali huruf besar sisanya kecil. Lalu `inisial(nama)` yang mengembalikan huruf awal setiap kata, misalnya `"Rehan Alfarizi"` → `"RA"`.

Jalankan: `node lessons/03-javascript/bab-08-string-angka-tanggal/latihan/01-isian.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 2: Format struk

File: [`latihan/02-struk.js`](latihan/02-struk.js)

Lengkapi `formatRupiah(n)` yang menghasilkan teks seperti `Rp 1.250.000` dengan `Intl.NumberFormat` (tanpa angka desimal), lalu ganti spasi khusus di hasilnya dengan spasi biasa (petunjuk: `replace(/\s/, " ")`). Lalu `barisStruk(nama, jumlah, harga)` yang menghasilkan `"Kopi susu x2 = Rp 36.000"`.

Jalankan: `node lessons/03-javascript/bab-08-string-angka-tanggal/latihan/02-struk.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 3: Jatuh tempo dan denda

File: [`latihan/03-jatuh-tempo.js`](latihan/03-jatuh-tempo.js)

Lengkapi `jatuhTempo(tanggalPinjam, lamaHari)` yang mengembalikan objek `Date` baru (tanggal pinjam jangan diubah), dan `hariTerlambat(jatuhTempo, tanggalKembali)` yang mengembalikan jumlah hari terlambat (0 kalau tidak terlambat). Lalu `teksJatuhTempo(tanggal)` yang menghasilkan misalnya `"Kamis, 3 Desember 2026"`. Cari sendiri opsi `weekday` di dokumentasi `toLocaleDateString` (MDN).

Jalankan: `node lessons/03-javascript/bab-08-string-angka-tanggal/latihan/03-jatuh-tempo.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

## Ringkasan

- `trim`, `toLowerCase`, `includes`, `split`, `join`, `slice`, `replaceAll`.
- Desimal tidak selalu tepat. Format uang dengan `Intl.NumberFormat("id-ID")`.
- Bulan di `Date` dimulai dari 0. Selisih tanggal dalam milidetik.

Berikutnya: [Bab 9. DOM](../bab-09-dom/materi.md)
