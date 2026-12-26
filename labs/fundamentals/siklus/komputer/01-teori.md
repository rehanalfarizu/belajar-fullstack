# Teori — Menjalankan program dan memberi masukan

**Setelah membaca ini kamu bisa** menjalankan program dari terminal, memberi
masukan, dan menjelaskan dari mana setiap baris hasilnya berasal.

## Masalahnya

Program sensor suhu harus bisa dipakai untuk ruang mana pun. Kalau nama ruang
ditulis langsung di kode, kodenya harus diubah setiap kali ruangnya berganti.
Solusinya, nama ruang diberikan **saat program dijalankan**.

## Gambaran

```text
kamu mengetik perintah
        │
        ▼
terminal ──► Node.js membaca berkas ──► kode dijalankan ──► hasil tampil di terminal
```

| Istilah | Arti sederhana |
|---|---|
| Berkas program | Teks kode yang tersimpan, misalnya `pantau.mjs` |
| Node.js | Aplikasi yang membaca dan menjalankan kode JavaScript |
| Proses | Program yang **sedang berjalan** |
| Argumen | Masukan yang ditulis di belakang nama berkas |

## Dari mana program mendapat argumen?

Node menyimpan isi perintah ke daftar bernama `process.argv`. Nomor urut daftar
dimulai dari 0. Untuk perintah `node pantau.mjs kamar 31`, isinya:

| Nomor | Isi | Keterangan |
|---:|---|---|
| 0 | lokasi Node.js | diisi otomatis |
| 1 | lokasi `pantau.mjs` | diisi otomatis |
| 2 | `"kamar"` | argumen **pertama** darimu |
| 3 | `"31"` | argumen **kedua** darimu |

Karena nomor 0 dan 1 sudah terpakai, argumenmu selalu mulai dari
`process.argv[2]`. Semua argumen berupa **teks**, termasuk `"31"`.

Terminal memisahkan argumen dengan spasi. Kalau satu argumen mengandung spasi,
apit dengan tanda kutip: `node pantau.mjs "ruang tamu"`.

## Kalau argumennya tidak diberikan

Nilainya `undefined`, yaitu cara JavaScript mengatakan "tidak ada isinya".
Tanda `??` menyediakan nilai pengganti:

```js
const tidakAda = undefined;
const kosong = "";

console.log(tidakAda ?? "cadangan");
console.log(kosong ?? "cadangan");
console.log("  kamar  ".trim());
console.log("   ".trim() === "");
```

Hasilnya:

```text
cadangan

kamar
true
```

- Baris 1: isinya `undefined`, jadi cadangan dipakai.
- Baris 2: hasilnya baris kosong. Teks kosong `""` tetap dianggap **ada**,
  sehingga `??` tidak menggantinya.
- Baris 3: `trim()` membuang spasi di awal dan akhir teks.
- Baris 4: teks yang isinya hanya spasi menjadi teks kosong setelah `trim()`.

## Menyusun kalimat dari nilai

```js
const ruang = "kamar";
console.log(`Ruang: ${ruang}`);
```

Hasilnya:

```text
Ruang: kamar
```

Teks diapit tanda *backtick* (tombol di kiri angka 1). Bagian `${ruang}` diganti
dengan isi variabel `ruang`.

## Kesalahan yang sering terjadi

| Gejala | Penyebab | Cara memeriksa |
|---|---|---|
| `Cannot find module` | Terminal berada di folder yang salah | Lihat folder di awal baris terminal, lalu pindah dengan `cd` |
| Muncul lokasi berkas, bukan nama | Membaca `process.argv[1]` | Cocokkan nomornya dengan tabel di atas |
| Hanya kata pertama yang terbaca | Argumen berspasi tidak dikutip | Pakai tanda kutip |

## Coba utak-atik

Buat berkas `progress/workspace/praktik/coba.mjs` untuk bereksperimen. Simpan dua baris ini, lalu jalankan dengan `node progress/workspace/praktik/coba.mjs kamar`:

```js
const ruang = process.argv[2] ?? "tanpa nama";
console.log(`Ruang: ${ruang}`);
```

Ubah **satu hal** setiap kali. Tulis tebakanmu, jalankan, lalu kembalikan kodenya
seperti semula sebelum percobaan berikutnya.

| Percobaan | Tebak dulu |
|---|---|
| 1. Jalankan tanpa `kamar` | Apa yang muncul? |
| 2. Jalankan dengan `ruang tamu` tanpa tanda kutip | Apakah kedua katanya muncul? |
| 3. Ganti `process.argv[2]` menjadi `process.argv[1]` | Dari mana nilainya berasal? |
| 4. Hapus `?? "tanpa nama"`, lalu jalankan tanpa argumen | Apakah programnya gagal? |

<details>
<summary>Hasil percobaan</summary>

1. `Ruang: tanpa nama`, karena argumennya `undefined` dan cadangan dipakai.
2. Hanya `Ruang: ruang`. Kata `tamu` menjadi argumen berikutnya.
3. Muncul lokasi berkas program, karena nomor 1 diisi otomatis oleh Node.
4. Tidak gagal, tetapi muncul `Ruang: undefined`.

</details>

Terakhir, buat satu percobaanmu sendiri. Tulis apa yang kamu ubah dan apa yang kamu
pelajari darinya.

## Cek paham

Untuk perintah `node pantau.mjs dapur`, apa isi `process.argv[2]` dan
`process.argv[3]`? Jawab dulu sebelum membuka.

<details>
<summary>Jawaban</summary>

`process.argv[2]` berisi `"dapur"`. `process.argv[3]` berisi `undefined`, karena
argumen kedua tidak diberikan.

</details>

## Hasil nyata: pemantau suhu, bagian 1

Mulai dari sini kamu membangun satu program sedikit demi sedikit. Buat sendiri
berkas `progress/workspace/pemantau-suhu/pantau.mjs`. Program menerima nama ruang
dan suhu.

| Perintah | Hasil yang harus muncul |
|---|---|
| `node progress/workspace/pemantau-suhu/pantau.mjs kamar 31` | `Ruang: kamar` lalu `Suhu: 31` |
| `node progress/workspace/pemantau-suhu/pantau.mjs` | `Ruang: tanpa nama` lalu `Suhu: belum ada` |

**Selesai kalau** kedua perintah memberi hasil yang persis sama dengan tabel.

## Sebelum mengerjakan latihan

Pada latihan, `solve(...)` menerima nama atau mode sebagai parameter. Nilainya
selalu teks atau `undefined`.

Lanjut ke [contoh kode](02-contoh/contoh.mjs). Penjelasan lebih dalam ada di
[materi lengkap](../../../../lessons/00-computing-fundamentals/terminal.md).
