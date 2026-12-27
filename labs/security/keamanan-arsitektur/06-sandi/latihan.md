# Latihan 06 · Hash dan verifikasi

**Boleh dimulai setelah** `asinkron`, karena kedua fungsi memakai `await`.

## Bagian A: `hashPassword(password)`

Hasilnya teks `scrypt:SALT:HASH`. `SALT` adalah 16 byte acak dan `HASH` 32 byte.
Keduanya ditulis dalam hex, jadi panjangnya 32 dan 64 karakter.

## Bagian B: `verifyPassword(password, stored)`

| Keadaan | Hasil |
|---|---|
| Kata sandi benar | `true` |
| Kata sandi salah | `false` |
| `stored` kosong, rusak, atau bukan teks | `false`, tanpa galat |

<details>
<summary>Petunjuk 1</summary>

`Buffer.from(teks, "hex")` mengubah hex kembali menjadi byte.

</details>

<details>
<summary>Petunjuk 2</summary>

Kalau panjang hash yang tersimpan bukan `KEY_LENGTH`, simpanannya pasti rusak. Periksa
itu sebelum menghitung apa pun.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/keamanan-arsitektur/06-sandi.mjs`. Jalankan dari
folder utama repo.

```powershell
node labs/security/keamanan-arsitektur/lab.mjs uji 06
```

Kalau berkasnya belum ada, jalankan `node labs/security/keamanan-arsitektur/lab.mjs siapkan`.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi
baris. Setelah itu, bandingkan dengan [jawaban acuan](acuan.mjs).

## Praktik nyata

Ukur waktu satu kali `hashPassword` dengan `console.time("hash")` dan
`console.timeEnd("hash")`. Lalu ubah `p` menjadi 1 dan bandingkan. Catat hasil di
laptopmu dan jelaskan siapa yang diuntungkan kalau hash dibuat lebih cepat. Kembalikan
nilainya setelah selesai.
