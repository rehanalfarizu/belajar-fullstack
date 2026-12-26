# Teori — Menulis dan membaca program JavaScript pertama

**Setelah membaca ini kamu bisa** menyimpan nilai, menyusun kalimat dari nilai itu,
dan membaca pesan galat untuk menemukan baris yang salah.

## Masalahnya

Program menghitung sesuatu, tetapi terminal kosong. Atau muncul tulisan merah yang
panjang. Keduanya mudah dilacak kalau kamu tahu apa yang dilakukan setiap baris.

## Gambaran

```text
const ruang = "kamar";     simpan teks "kamar" dengan nama ruang
        │
        ▼
console.log(ruang);        tampilkan isinya di terminal
```

JavaScript menjalankan kode **dari atas ke bawah**, satu per satu.

| Istilah | Arti sederhana |
|---|---|
| `const` | Memberi nama pada sebuah nilai |
| *String* | Tipe untuk teks, diapit tanda kutip atau *backtick* |
| Fungsi | Langkah yang diberi nama supaya bisa dipakai berulang |
| Metode | Fungsi milik sebuah nilai, dipanggil dengan titik |
| `return` | Menyerahkan hasil fungsi ke kode yang memanggilnya |
| `console.log` | Menampilkan nilai di terminal |

## Contoh: menyimpan, menyusun, menampilkan

```js
const ruang = "kamar";
const suhu = 31;

console.log(ruang + ": " + suhu);
console.log(`${ruang}: ${suhu} derajat`);
console.log(typeof ruang, typeof suhu);
```

Hasilnya:

```text
kamar: 31
kamar: 31 derajat
string number
```

- `+` menyambung teks. Spasi harus kamu tulis sendiri di dalam tanda kutip.
- Cara kedua memakai *backtick* dan `${...}`. Bentuk kalimatnya lebih mudah dilihat.
- `typeof` memberi tahu tipe sebuah nilai.

## `return` dan `console.log` itu berbeda

```js
function buatLabel(ruang) {
  return `Ruang ${ruang}`;
}

const label = buatLabel("dapur");
console.log(label);
console.log(label.length);
```

Hasilnya:

```text
Ruang dapur
11
```

`return` menyerahkan teks, lalu teks itu disimpan di `label`. Belum ada yang tampil
sampai `console.log` dipanggil. Ibaratnya, `return` memberikan surat kepadamu,
sedangkan `console.log` membacakannya keras-keras.

## Huruf besar dan kecil dibedakan

JavaScript menganggap `suhu` dan `Suhu` sebagai dua nama berbeda. Aturan ini juga
berlaku untuk metode. Metode JavaScript memakai pola *camelCase*: kata pertama huruf
kecil, lalu setiap kata berikutnya diawali huruf besar, seperti `trimStart`.

```js
console.log("DAPUR".toLowerCase());
```

Hasilnya:

```text
dapur
```

## Membaca pesan galat

```text
file:///C:/belajar/coba.mjs:3
console.log(Ruang);
            ^
ReferenceError: Ruang is not defined
```

Baca tiga hal saja dulu:

1. **Baris berapa?** Angka setelah nama berkas: baris 3.
2. **Bagian mana?** Tanda `^` menunjuk `Ruang`.
3. **Apa masalahnya?** Nama `Ruang` belum pernah dibuat. Mungkin maksudnya `ruang`.

| Pesan | Arti |
|---|---|
| `... is not defined` | Nama itu belum dibuat atau salah eja |
| `... is not a function` | Yang dipanggil bukan fungsi, sering karena nama metode salah eja |
| `SyntaxError` | Ada tanda kurung, kutip, atau koma yang salah |

## Coba utak-atik

Buat berkas `progress/workspace/praktik/coba.mjs` untuk bereksperimen. Pakai contoh `buatLabel` di atas.
Salin kodenya ke berkas itu, lalu jalankan dengan
`node progress/workspace/praktik/coba.mjs`.

Ubah **satu hal** setiap kali. Tulis tebakanmu, jalankan, lalu kembalikan kodenya
seperti semula sebelum percobaan berikutnya.

| Percobaan | Tebak dulu |
|---|---|
| 1. Hapus kata `return` saja | Apa isi `label` sekarang? |
| 2. Ganti *backtick* menjadi tanda kutip biasa | Apakah nama ruangnya masih muncul? |
| 3. Ganti `"dapur"` menjadi angka `7` | Apakah hasilnya masih teks? |

<details>
<summary>Hasil percobaan</summary>

1. `undefined`. Setelah itu program berhenti dengan `TypeError`, karena `undefined` tidak punya `length`.
2. Tidak. Yang tercetak adalah `Ruang ${ruang}` apa adanya, dan panjangnya 14.
3. Masih. Muncul `Ruang 7` dan panjangnya 7, karena angkanya disisipkan ke dalam teks.

</details>

Terakhir, buat satu percobaanmu sendiri. Tulis apa yang kamu ubah dan apa yang kamu
pelajari darinya.

## Cek paham

Apa yang tampil kalau program hanya berisi definisi `buatLabel` dan baris
`buatLabel("kamar");`?

<details>
<summary>Jawaban</summary>

Tidak ada yang tampil. Fungsi menyerahkan teksnya dengan `return`, tetapi tidak ada
`console.log` yang menampilkannya.

</details>

## Hasil nyata: pemantau suhu, bagian 3

Ubah `progress/workspace/pemantau-suhu/pantau.mjs`. Susun hasilnya menjadi satu baris
di dalam fungsi yang memakai `return`, lalu tampilkan dari luar fungsi.

| Perintah | Hasil yang harus muncul |
|---|---|
| `node progress/workspace/pemantau-suhu/pantau.mjs kamar 31` | `[kamar] 31 derajat` |
| `node progress/workspace/pemantau-suhu/pantau.mjs dapur 28` | `[dapur] 28 derajat` |

**Selesai kalau** hasilnya persis sama dan `console.log` tidak berada di dalam
fungsi.

## Sebelum mengerjakan latihan

Semua latihan bisa dijalankan dengan Node.js, tanpa browser. Fungsi `solve` harus
memakai `return`, karena uji memeriksa nilai yang diserahkan.

Lanjut ke [contoh kode](02-contoh/contoh.mjs). Penjelasan lebih dalam ada di
[materi lengkap](../../../../lessons/03-javascript/bab-01-javascript-pertama/materi.md).
