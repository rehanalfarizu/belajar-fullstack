# Bab 06 · Menyimpan kata sandi

**Setelah bab ini kamu bisa** menyimpan kata sandi sehingga orang yang mencuri database
tetap sulit mengetahui isinya.

## Masalahnya

Database bisa bocor lewat cadangan yang tertinggal atau celah lain. Banyak orang
memakai kata sandi yang sama di beberapa layanan. Satu kebocoran di aplikasimu bisa
membuka akun surel mereka.

## Gambaran

```text
DAFTAR   kata sandi + salt acak ─► scrypt (sengaja lambat) ─► simpan salt dan hash

MASUK    kata sandi + salt tersimpan ─► scrypt ─► sama dengan hash tersimpan?
```

Server tidak pernah menyimpan kata sandi, dan tidak bisa mengembalikannya. Karena itu
fitur "lupa kata sandi" membuat kata sandi baru.

## Istilah

| Istilah | Arti sederhana |
|---|---|
| Hash | Hasil hitungan satu arah. Mudah dihitung, sulit dibalik |
| Salt | Data acak yang berbeda untuk setiap akun |
| Enkripsi | Bisa dibalik dengan kunci. **Bukan** untuk kata sandi |
| scrypt | Hash untuk kata sandi yang sengaja lambat dan memakai banyak memori |

## Contoh lengkap

```js
import { createHash, scryptSync } from "node:crypto";

const fast = (text) => createHash("sha256").update(text).digest("hex").slice(0, 12);
console.log("Tanpa salt, Nina:", fast("rahasia"));
console.log("Tanpa salt, Eka :", fast("rahasia"));

// Salt ditulis tetap hanya supaya hasil contoh ini sama di semua laptop.
const slow = (text, salt) => scryptSync(text, salt, 32).toString("hex").slice(0, 12);
console.log("Dengan salt, Nina:", slow("rahasia", "salt-nina"));
console.log("Dengan salt, Eka :", slow("rahasia", "salt-eka"));
```

Hasilnya:

```text
Tanpa salt, Nina: 541e984103d4
Tanpa salt, Eka : 541e984103d4
Dengan salt, Nina: d62dba038448
Dengan salt, Eka : bffa021a16ff
```

Tanpa salt, dua orang dengan kata sandi sama punya hash sama. Penyerang juga bisa
memakai daftar hash yang sudah jadi. Dengan salt, setiap akun harus ditebak
sendiri-sendiri.

SHA-256 dibuat **cepat**, sehingga penyerang bisa mencoba sangat banyak tebakan. scrypt
dibuat lambat. Satu login yang butuh sepersekian detik tidak terasa, tetapi jutaan
tebakan menjadi mahal.

## Pilihan algoritma

OWASP menyarankan **Argon2id** lebih dulu, lalu scrypt kalau Argon2id tidak tersedia.
Modul ini memakai scrypt karena sudah ada di Node.js tanpa memasang paket. Pengaturan di
latihan (`N=2^15, r=8, p=3`) termasuk yang disarankan
[OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html).

## Kesalahan yang sering terjadi

| Gejala | Penyebab |
|---|---|
| Hash selalu sama untuk kata sandi yang sama | Salt ditulis tetap di kode |
| `Input buffers must have the same byte length` | Panjang tidak diperiksa sebelum `timingSafeEqual` |
| Kata sandi muncul di log | Seluruh isi permintaan dicatat. Lihat bab 09 |

`timingSafeEqual` membandingkan dengan waktu yang tidak bergantung pada letak
perbedaan. Perbandingan `===` bisa berhenti lebih awal dan memberi petunjuk kecil.

## Coba utak-atik

Buat berkas `progress/workspace/praktik/coba.mjs` dan salin [contoh](contoh.mjs) di atas
ke dalamnya. Jalankan dari folder utama repo:

```powershell
node progress/workspace/praktik/coba.mjs
```

Ubah **satu baris percobaan** setiap kali. Tulis tebakanmu, jalankan, lalu kembalikan
kodenya sebelum mencoba yang berikutnya.

| Percobaan | Tebak dulu |
|---|---|
| 1. Ganti `"salt-eka"` menjadi `"salt-nina"` | Apa yang terjadi pada hash Eka? |
| 2. Ubah satu huruf pada kata sandi Eka menjadi `"rahasiA"` | Apakah hash-nya mirip? |

<details>
<summary>Hasil percobaan</summary>

1. Sama dengan milik Nina. Salt yang tidak unik kehilangan gunanya.
2. Tidak mirip sama sekali. Perubahan kecil mengubah seluruh hasil.

</details>

Terakhir, buat satu percobaanmu sendiri dan catat apa yang kamu pelajari.

## Cek paham

Salt disimpan di sebelah hash tanpa disembunyikan. Apakah itu masalah?

<details>
<summary>Jawaban</summary>

Bukan. Tugas salt adalah membuat setiap akun berbeda, bukan menjadi rahasia. Server
memang membutuhkannya untuk menghitung ulang hash saat login.

</details>

Lanjut ke [latihan](latihan.md).
