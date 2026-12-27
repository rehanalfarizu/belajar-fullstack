# Latihan 10 · Batas waktu dan percobaan ulang

**Boleh dimulai setelah** `asinkron`.

## Bagian A: `withTimeout(operation, ms)`

`operation(signal)` mengembalikan Promise.

| Keadaan | Hasil |
|---|---|
| Selesai sebelum `ms` | Hasil `operation` |
| `operation` gagal | Galat aslinya |
| Lebih lama dari `ms` | Galat dengan `code` `"TIMEOUT"`, dan `signal.aborted` menjadi `true` |

## Bagian B: `retry(operation, { attempts, wait, isTemporary })`

- `attempts` adalah jumlah percobaan **total**.
- Jeda: `wait(100)`, `wait(200)`, `wait(400)`, dan seterusnya.
- Galat yang tidak sementara langsung dilempar.
- Setelah percobaan terakhir gagal, lempar galatnya tanpa menunggu lagi.

Dengan `attempts: 4` dan tiga kegagalan di awal, `operation` dipanggil 4 kali dan jedanya
`[100, 200, 400]`.

<details>
<summary>Petunjuk 1</summary>

`Promise.race([a, b])` selesai mengikuti Promise yang lebih dulu selesai. Buat satu
Promise yang gagal setelah `ms`.

</details>

<details>
<summary>Petunjuk 2</summary>

`new AbortController()` punya `signal` dan `abort()`. Hapus timer di `finally`. Untuk
jeda, rumusnya `100 * 2 ** (percobaan - 1)`.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/keamanan-arsitektur/10-kegagalan.mjs`. Jalankan dari
folder utama repo.

```powershell
node labs/security/keamanan-arsitektur/lab.mjs uji 10
```

Kalau berkasnya belum ada, jalankan `node labs/security/keamanan-arsitektur/lab.mjs siapkan`.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi
baris. Setelah itu, bandingkan dengan [jawaban acuan](acuan.mjs).

## Praktik nyata

Buat server kecil dengan `node:http` yang sengaja menunggu 3 detik sebelum menjawab.
Panggil dengan `withTimeout((signal) => fetch(alamat, { signal }), 1000)`. **Selesai
kalau** programmu melaporkan `TIMEOUT` setelah sekitar 1 detik, bukan 3 detik.
