# Membaca Kode: Memahami Sebelum Mengubah

> Waktu baca: 25 menit. Siapkan kertas dan pulpen, karena topik ini paling cepat
> dipahami sambil menulis tabel.

## Kenapa ini penting

Di tempat kerja, kamu lebih sering **membaca** kode daripada menulisnya. Hari pertama
magang biasanya tidak dimulai dengan "buat aplikasi baru", tapi "perbaiki bug di fitur
ini" atau "tambahkan satu kolom di halaman itu". Kodenya sudah ada, ditulis orang lain,
kadang bertahun-tahun lalu.

Membaca kode juga satu-satunya cara memakai AI dengan aman. Kalau kamu tidak bisa
membaca kode yang diberikan AI, kamu tidak tahu apakah kode itu benar. Di interview,
pertanyaan "jelaskan kode ini baris per baris" muncul justru untuk menguji hal ini.

Kabar baiknya, membaca kode adalah keterampilan yang bisa dilatih dengan cara yang
sangat mekanis: **tabel telusur**.

## Cara keliru: membaca dari atas ke bawah seperti novel

Banyak pemula membaca kode baris per baris dari atas, lalu di baris ke-10 sudah lupa
apa isi baris ke-2. Kode tidak ditulis untuk dibaca seperti cerita. Kode ditulis untuk
dijalankan, dan urutan jalannya sering berbeda dari urutan tulisannya (fungsi
dipanggil dari bawah, perulangan kembali ke atas).

## Cara yang benar: lima langkah

### Langkah 1: Cari input dan output dulu

Untuk setiap fungsi, lihat tiga hal: **nama**, **parameter** (input), dan **`return`**
(output). Lalu tanyakan: "Fungsi ini menerima apa dan mengembalikan apa?"

```javascript
function hitungRataRata(daftarNilai) {
  // ...
  return total / daftarNilai.length;
}
```

Tanpa membaca isinya pun kamu sudah tahu: menerima daftar nilai, mengembalikan satu
angka hasil bagi.

### Langkah 2: Lihat bentuk besarnya

Cari "bangunan" utamanya: ada perulangan? ada kondisi? memanggil fungsi lain? Jangan
pedulikan detail dulu. Ini dekomposisi, tapi dari arah sebaliknya: kodenya sudah ada,
kamu membongkarnya jadi bagian.

### Langkah 3: Telusuri dengan tabel

Pilih input kecil, lalu jalankan kodenya **di kepala** sambil mencatat nilai setiap
variabel di tabel. Ini cara paling ampuh, dan dipakai developer berpengalaman juga.

```javascript
function hitungRataRata(daftarNilai) {
  let total = 0;
  for (const nilai of daftarNilai) {
    if (nilai >= 60) {
      total += nilai;
    }
  }
  return total / daftarNilai.length;
}

console.log(hitungRataRata([80, 50, 70]));
```

| Putaran | `nilai` | `nilai >= 60`? | `total` |
|---|---|---|---|
| awal | | | 0 |
| 1 | 80 | ya | 80 |
| 2 | 50 | tidak | 80 |
| 3 | 70 | ya | 150 |

Hasilnya `150 / 3 = 50`.

Sekarang lihat apa yang ditemukan tabel ini: nama fungsinya "rata-rata", tapi yang
dijumlahkan hanya nilai lulus, sedangkan pembaginya **semua** nilai. Itu bug yang
lolos kalau kode hanya dibaca sekilas. Coba juga input kosong `[]`: hasilnya `0 / 0`,
yaitu `NaN`. Bug kedua, ditemukan tanpa menjalankan apa pun.

### Langkah 4: Ringkas dalam satu kalimat

Setelah menelusuri, tulis apa yang dilakukan fungsi itu dalam bahasa Indonesia, satu
kalimat. Kalau tidak bisa, berarti belum paham. Kembali ke langkah 3 dengan input lain.

> `hitungRataRata` menjumlahkan nilai yang ≥ 60 lalu membaginya dengan jumlah semua nilai.

Kalimat itu sekaligus memperlihatkan bug-nya.

### Langkah 5: Ubah sedikit, tebak, lalu jalankan

Ganti satu hal (angka, kondisi, urutan), **tebak dulu** hasilnya, baru jalankan. Kalau
tebakanmu salah, di situlah ada bagian yang belum kamu pahami. Ini cara belajar paling
cepat dari kode orang lain.

## Hal kecil yang sering salah dibaca

### `=` itu memberi nilai, bukan "sama dengan"

```javascript
let a = 5;
let b = a;
a = a + 3;
console.log(a, b); // 8 5
```

Baca `a = a + 3` sebagai "ambil nilai `a` sekarang, tambah 3, simpan lagi ke `a`".
`b` tidak ikut berubah karena `b` menyimpan **salinan** angka 5. Untuk membandingkan,
JavaScript memakai `===`.

### Salinan vs rujukan

Untuk angka dan teks, `=` menyalin nilainya. Untuk objek dan array, `=` hanya menyalin
**alamat**, jadi dua variabel menunjuk ke barang yang sama.

```javascript
const a = { nilai: 1 };
const b = a;
b.nilai = 99;
console.log(a.nilai); // 99
```

Bayangkan objek itu sebuah rumah. `a` dan `b` sama-sama memegang alamat rumah yang sama,
bukan dua rumah berbeda.

### `return` dan `console.log` itu berbeda

```javascript
function sapa(nama) {
  console.log("Halo " + nama);
}

const hasil = sapa("Rina");
console.log(hasil);
```

Output-nya dua baris: `Halo Rina`, lalu `undefined`. `console.log` hanya **menampilkan**
ke layar. Fungsi `sapa` tidak punya `return`, jadi tidak mengembalikan apa pun, dan
`hasil` berisi `undefined`.

### Variabel dengan nama sama di dalam fungsi

```javascript
let pesan = "luar";

function ubah() {
  let pesan = "dalam";
  return pesan;
}

console.log(ubah(), pesan); // dalam luar
```

`let pesan` di dalam fungsi membuat variabel **baru** yang hanya hidup di dalam fungsi
itu. Variabel di luar tidak tersentuh. Ini disebut *scope*.

### Tipe data yang diam-diam berubah

```javascript
console.log("5" + 3);   // "53"  (teks digabung)
console.log("5" - 3);   // 2     (teks diubah jadi angka)
console.log(5 == "5");  // true
console.log(5 === "5"); // false
```

Data dari form, URL, dan file hampir selalu berupa **teks**. Kalau ada hasil aneh seperti
`"53"`, curigai tipe datanya dulu.

## Membaca pesan error

Pesan error bukan musuh. Ia memberi tahu **apa**, **di mana**, dan sering juga **kenapa**.
Baca sampai habis, dari atas.

```text
TypeError: Cannot read properties of undefined (reading 'nama')
    at tampilkanUser (/home/rina/app/user.js:12:24)
    at Object.<anonymous> (/home/rina/app/index.js:5:1)
```

| Bagian | Artinya |
|---|---|
| `TypeError` | Jenis error: memakai nilai dengan cara yang tidak cocok dengan tipenya |
| `Cannot read properties of undefined (reading 'nama')` | Kode mencoba membaca `.nama` dari sesuatu yang isinya `undefined` |
| `user.js:12:24` | File `user.js`, baris 12, kolom 24. Mulai periksa di sini |
| baris-baris `at ...` di bawahnya | Jejak pemanggilan: `index.js` baris 5 memanggil `tampilkanUser` |

Jadi di `user.js` baris 12 ada sesuatu seperti `user.nama`, dan `user` ternyata
`undefined`. Pertanyaan berikutnya: **kenapa** `user` kosong? Ikuti jejaknya ke
`index.js` baris 5, lihat apa yang dikirim ke `tampilkanUser`.

## Membaca proyek yang lebih besar

Jangan buka semua file satu per satu. Ikuti **satu alur** dari awal sampai akhir.

1. **Cari pintu masuk.** Di Node biasanya `index.js`, `server.js`, atau yang tertulis
   di `package.json` bagian `main` atau `scripts.start`. Di Laravel, `routes/web.php`
   atau `routes/api.php`. Di React, `main.jsx` lalu `App.jsx`.
2. **Ikuti satu permintaan.** Misalnya `POST /api/pesanan`: route mana yang
   menanganinya, controller apa yang dipanggil, service apa yang dipakai, query apa
   yang jalan ke database.
3. **Gambar alurnya** di kertas dengan panah. Lima kotak dan empat panah sudah cukup.

Alat bantu di VS Code:

- `Ctrl` + klik pada nama fungsi: lompat ke tempat fungsi itu ditulis.
- `Ctrl` + `Shift` + `F`: cari kata di seluruh proyek.
- Klik kanan, **Find All References**: lihat di mana saja fungsi dipakai.

## Kalau tabel telusur terlalu panjang

Untuk kode yang lebih rumit, biarkan komputer yang mencatat:

```javascript
for (const nilai of daftarNilai) {
  console.log("cek nilai:", nilai, "total sebelum:", total);
  // ...
}
```

Atau pakai *debugger* di VS Code / Chrome DevTools: pasang titik henti (*breakpoint*),
jalankan, lalu lihat isi setiap variabel langkah demi langkah. Caranya dibahas di
[tutorial debugging](../../../../level-1-dasar-web/tutorial/05-debug-chrome-devtools.md).

Tetap biasakan tabel di kertas untuk kode pendek. Di interview, kamu tidak selalu boleh
menjalankan kode.

## Kesalahan umum

- **Membaca tanpa input contoh.** Kode baru "hidup" kalau dijalankan dengan data nyata,
  walau hanya di kepala.
- **Berhenti di nama fungsi.** Nama bisa bohong, seperti `hitungRataRata` di atas.
- **Membaca error hanya baris pertama.** Baris `at ...` menunjukkan jalan pulang ke
  penyebabnya.
- **Mengubah kode sebelum paham.** Ubah satu hal, tebak, jalankan. Bukan mengubah lima
  hal sekaligus lalu berharap berhasil.

## Ringkasan

- Lima langkah: input-output, bentuk besar, tabel telusur, satu kalimat, ubah dan tebak.
- `=` memberi nilai; objek dan array disalin sebagai rujukan, bukan isinya.
- `return` mengembalikan nilai, `console.log` hanya menampilkan.
- Pesan error: jenis, penjelasan, file:baris:kolom, lalu jejak pemanggilan.
- Proyek besar dibaca dengan mengikuti satu alur, bukan membuka semua file.

## Lanjut

- Praktik membaca kode orang lain: [refactor kasir](../../../materi-praktikum/02-latihan-kode-rapi/soal/01-refactor-kasir.md)
  (kodenya berantakan, kamu harus memahaminya dulu sebelum merapikan).
- Praktik membaca soal dan diagram: [latihan membaca dokumen](../../../materi-praktikum/01-latihan-membaca-dokumen/README.md).
- Topik berikutnya: [Problem solving dan debugging](../03-problem-solving-dan-debugging/teori.md).
