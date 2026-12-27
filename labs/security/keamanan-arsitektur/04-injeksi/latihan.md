# Latihan 04 · Pencarian yang aman

**Boleh dimulai setelah** `postgresql`, atau setelah kamu mengenal `SELECT` dan `WHERE`.
Database latihan dibuat di memori, jadi tidak perlu memasang apa pun.

Berkas kerjamu berisi dua fungsi yang **bekerja tetapi rentan**. Perbaiki keduanya.

## Bagian A: `findByRoom(db, room)`

Kembalikan `room` dan `celsius` untuk ruangan dengan nama yang sama persis.

| `room` | Hasil |
|---|---|
| `"kamar"` | satu baris |
| `"ruang o'neil"` | satu baris |
| `"x' OR '1'='1"` | array kosong |

## Bagian B: `listSorted(db, column)`

Urutkan menurut `celsius` atau `at`. Untuk nama lain, lempar `new Error("SORT_INVALID")`.

<details>
<summary>Petunjuk 1</summary>

`.all(nilai)` mengisi tanda tanya di perintah SQL.

</details>

<details>
<summary>Petunjuk 2</summary>

Kalau memakai objek biasa sebagai daftar, `daftar["constructor"]` ternyata ada isinya.
`Map` tidak punya masalah itu.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/keamanan-arsitektur/04-injeksi.mjs`. Jalankan dari
folder utama repo.

```powershell
node labs/security/keamanan-arsitektur/lab.mjs uji 04
```

Kalau berkasnya belum ada, jalankan `node labs/security/keamanan-arsitektur/lab.mjs siapkan`.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi
baris. Setelah itu, bandingkan dengan [jawaban acuan](acuan.mjs).

## Praktik nyata

Sebelum memperbaiki, buat berkas percobaan yang membuktikan celahnya: tunjukkan satu
masukan yang mengeluarkan semua baris dari `findByRoom`. Simpan sebagai bukti
"sebelum", lalu jalankan lagi setelah diperbaiki sebagai bukti "sesudah".
