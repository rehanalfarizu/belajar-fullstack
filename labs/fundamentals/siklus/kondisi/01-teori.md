# Teori — Membuat keputusan dengan if dan else

**Setelah membaca ini kamu bisa** membuat program memilih satu dari beberapa hasil,
dan membuktikan bahwa pilihannya benar di angka batas.

## Masalahnya

Program harus memberi label pada baterai sensor: mati, lemah, atau cukup. Setiap
angka hanya boleh mendapat **satu** label.

## Gambaran

```text
baterai = 15

baterai === 0 ?  ── ya ──► "mati"
      │ tidak
      ▼
baterai < 20 ?   ── ya ──► "lemah"    ◄ berhenti di sini
      │ tidak
      ▼
                           "cukup"
```

Pemeriksaan berjalan **dari atas** dan berhenti di kondisi pertama yang benar.

| Bagian | Arti sederhana |
|---|---|
| `if (kondisi)` | Kalau kondisi benar, jalankan blok ini |
| `else if (kondisi)` | Kalau yang di atas salah, coba kondisi ini |
| `else` | Kalau semua kondisi di atas salah |
| Cabang | Salah satu jalan yang bisa dipilih program |
| Nilai batas | Angka tempat hasilnya berubah |

## Contoh lengkap

```js
function labelBaterai(persen) {
  if (persen === 0) {
    return "mati";
  } else if (persen < 20) {
    return "lemah";
  } else {
    return "cukup";
  }
}

console.log(labelBaterai(0));
console.log(labelBaterai(19));
console.log(labelBaterai(20));
```

Hasilnya:

```text
mati
lemah
cukup
```

| `persen` | `=== 0`? | `< 20`? | Hasil |
|---:|---|---|---|
| 0 | ya | tidak diperiksa | mati |
| 19 | tidak | ya | lemah |
| 20 | tidak | tidak | cukup |

`else if (persen < 20)` tidak perlu menulis "dan bukan 0". Kalau program sampai di
sana, angka 0 pasti sudah ditangani baris sebelumnya.

## Tanda pembanding

| Tanda | Arti | Untuk nilai tepat 20 |
|---|---|---|
| `nilai < 20` | kurang dari 20 | `false` |
| `nilai <= 20` | kurang dari atau sama dengan 20 | `true` |
| `nilai > 20` | lebih dari 20 | `false` |
| `nilai >= 20` | lebih dari atau sama dengan 20 | `true` |
| `nilai === 20` | sama persis, termasuk tipenya | `true` |

Satu tanda `=` artinya **mengisi** variabel. Untuk **membandingkan**, pakai `===`.

Cara memilih tanda: ucapkan aturannya, lalu tanyakan "angka batasnya ikut atau
tidak?". Kalau ikut, pakai tanda yang ada `=`-nya.

## Menggabungkan kondisi

| Tanda | Arti | Benar kalau |
|---|---|---|
| `&&` | dan | **keduanya** benar |
| `\|\|` | atau | **salah satu** atau keduanya benar |
| `!` | bukan | nilai di belakangnya salah |

```js
const persen = 55;
const sedangDiisi = false;

console.log(persen >= 20 && persen < 80);
console.log(persen < 20 || sedangDiisi);
console.log(!sedangDiisi);
```

Hasilnya:

```text
true
false
true
```

Rentang harus ditulis dengan dua perbandingan, seperti baris pertama. Bentuk
`20 <= persen < 80` tidak bekerja seperti di matematika.

## Menolak masukan yang salah lebih dulu

Periksa masukan yang tidak sah di **paling atas**. Setelah itu, sisa kode boleh
menganggap nilainya benar.

```js
function cekPersen(persen) {
  if (!Number.isInteger(persen)) return "tidak sah";
  if (persen < 0 || persen > 100) return "tidak sah";
  return "sah";
}

console.log(cekPersen(50));
console.log(cekPersen("50"));
console.log(cekPersen(101));
```

Hasilnya:

```text
sah
tidak sah
tidak sah
```

`Number.isInteger` memastikan nilainya angka bulat. Teks `"50"` ditolak karena
tipenya bukan angka. Untuk memastikan nilai bertipe benar/salah, pakai
`typeof nilai === "boolean"`.

Setelah `return`, fungsi langsung selesai. Karena itu `if` berikutnya tidak wajib
memakai `else`.

## Kesalahan yang sering terjadi

| Gejala | Penyebab | Cara memeriksa |
|---|---|---|
| Hasil salah hanya di angka batas | `<` tertukar dengan `<=` | Uji sebelum, tepat, dan sesudah batas |
| Satu label tidak pernah muncul | Kondisi yang lebih luas ditulis di atasnya | Telusuri dengan tabel dari atas |
| Teks `"50"` ikut lolos | Tipe tidak diperiksa | Tambahkan pemeriksaan di awal |

## Coba utak-atik

Buat berkas `progress/workspace/praktik/coba.mjs` untuk bereksperimen. Pakai contoh `labelBaterai` di atas.
Salin kodenya ke berkas itu, lalu jalankan dengan
`node progress/workspace/praktik/coba.mjs`.

Ubah **satu hal** setiap kali. Tulis tebakanmu, jalankan, lalu kembalikan kodenya
seperti semula sebelum percobaan berikutnya.

| Percobaan | Tebak dulu |
|---|---|
| 1. Ganti `persen < 20` menjadi `persen <= 20` | Angka mana yang hasilnya berubah? |
| 2. Tukar dua kondisinya beserta hasilnya, sehingga `persen < 20` diperiksa pertama | Label mana yang hilang? |
| 3. Hapus baris `return "lemah";` | Apa yang muncul untuk 19? |
| 4. Tambahkan `console.log(labelBaterai(-5));` | Apakah hasilnya masuk akal? |

<details>
<summary>Hasil percobaan</summary>

1. Hanya 20, dari `cukup` menjadi `lemah`. Angka lain tetap sama.
2. `mati` tidak pernah muncul. Angka 0 sudah tertangkap oleh `persen < 20`.
3. `undefined`, karena cabangnya dipilih tetapi tidak menyerahkan apa pun.
4. Hasilnya `lemah`, padahal baterai tidak mungkin -5. Karena itu masukan perlu diperiksa di awal.

</details>

Terakhir, buat satu percobaanmu sendiri. Tulis apa yang kamu ubah dan apa yang kamu
pelajari darinya.

## Cek paham

Apa yang salah kalau `persen < 20` ditulis **sebelum** `persen === 0`?

<details>
<summary>Jawaban</summary>

Nilai 0 juga kurang dari 20, jadi program langsung memilih "lemah". Label "mati"
tidak akan pernah muncul.

</details>

## Hasil nyata: pemantau suhu, bagian 5

Ubah rencana di `rencana.md` menjadi kode di `pantau.mjs`. Hapus baris tipe dan
selisih dari bagian 4.

| Argumen | Hasil yang harus muncul |
|---|---|
| `kamar 17` | `[kamar] 17 derajat: dingin` |
| `kamar 18` | `[kamar] 18 derajat: normal` |
| `kamar 30` | `[kamar] 30 derajat: normal` |
| `kamar 31` | `[kamar] 31 derajat: panas` |
| `kamar abc` | `[kamar] data suhu tidak sah` |
| `kamar` | `[kamar] data suhu tidak sah` |

**Selesai kalau** keenam hasil cocok. Sekarang kamu punya alarm suhu sederhana.

## Sebelum mengerjakan latihan

Beberapa soal memakai **menit sejak tengah malam**: pukul 00.00 adalah 0, pukul
08.00 adalah 480, pukul 16.00 adalah 960, dan pukul 23.59 adalah 1439.

Lanjut ke [contoh kode](02-contoh/contoh.mjs). Penjelasan lebih dalam ada di
[materi lengkap](../../../../lessons/03-javascript/bab-03-operator-dan-percabangan/materi.md).
