# Latihan 03 · Memeriksa bacaan suhu

**Boleh dimulai setelah** paket `koleksi`.

## Bagian A: `parseJson(text, maxBytes)`

| Keadaan | Hasil |
|---|---|
| Ukuran lebih dari `maxBytes` | `{ ok: false, errors: ["BODY_TOO_LARGE"] }` |
| Teks bukan JSON | `{ ok: false, errors: ["JSON_INVALID"] }` |
| Sah | `{ ok: true, value }` |

Tepat sebesar `maxBytes` masih diterima. Ukur dengan `Buffer.byteLength(text)`.

## Bagian B: `parseReading(body)`

| Properti | Aturan | Kode kesalahan |
|---|---|---|
| `body` | Objek biasa, bukan `null` atau array | `BODY_INVALID` |
| `room` | 1 sampai 30 karakter: huruf kecil `a-z`, angka, atau `-` | `ROOM_INVALID` |
| `celsius` | Angka dari -40 sampai 85 | `CELSIUS_INVALID` |

| Panggilan | Hasil |
|---|---|
| `parseReading({ room: "kamar-1", celsius: 25.5, role: "admin" })` | `{ ok: true, value: { room: "kamar-1", celsius: 25.5 } }` |
| `parseReading({ room: "<b>", celsius: "25" })` | `{ ok: false, errors: ["ROOM_INVALID", "CELSIUS_INVALID"] }` |
| `parseReading(null)` | `{ ok: false, errors: ["BODY_INVALID"] }` |

<details>
<summary>Petunjuk 1</summary>

`try { ... } catch { ... }` menangkap galat dari `JSON.parse`, sehingga program tidak
berhenti.

</details>

<details>
<summary>Petunjuk 2</summary>

Pola `/^[a-z0-9-]{1,30}$/.test(room)` memeriksa seluruh teks. Tanda `^` berarti awal
dan `$` berarti akhir. Pastikan dulu `room` bertipe teks.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/keamanan-arsitektur/03-validasi.mjs`. Jalankan dari
folder utama repo.

```powershell
node labs/security/keamanan-arsitektur/lab.mjs uji 03
```

Kalau berkasnya belum ada, jalankan `node labs/security/keamanan-arsitektur/lab.mjs siapkan`.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi
baris. Setelah itu, bandingkan dengan [jawaban acuan](acuan.mjs).

## Praktik nyata

Tulis tiga masukan jahat buatanmu sendiri untuk `parseReading`, lalu jalankan. Kalau
ada yang lolos padahal seharusnya tidak, perbaiki aturannya.
