# Latihan 09 · Konfigurasi, log, dan galat

**Boleh dimulai setelah** paket `koleksi`. Bagian B paling sulit, jadi boleh dikerjakan
terakhir.

## Bagian A: `loadConfig(env)`

| Pengaturan | Aturan | Kalau salah |
|---|---|---|
| `PORT` | Kosong berarti 3000. Kalau diisi: bilangan bulat 1 sampai 65535 | `Error("PORT tidak sah")` |
| `SESSION_SECRET` | Wajib, minimal 32 karakter | `Error("SESSION_SECRET tidak sah")` |

"Kosong" berarti `undefined`. Teks `""` adalah nilai yang salah. Hasil yang benar:
`{ port: 3000, sessionSecret: "..." }`.

## Bagian B: `redact(value)`

Mengembalikan salinan dengan isi rahasia diganti `"[disembunyikan]"`. Nama yang
disembunyikan ada di array `hidden`. `Password` dan `password` dianggap sama. Objek dan
array di dalamnya juga diperiksa. Data asli tidak boleh berubah.

| Masukan | Hasil |
|---|---|
| `{ user: "nina", password: "x" }` | `{ user: "nina", password: "[disembunyikan]" }` |
| `{ list: [{ token: "z" }, 1] }` | `{ list: [{ token: "[disembunyikan]" }, 1] }` |

## Bagian C: `toPublicError(error, requestId)`

| Galat | Hasil |
|---|---|
| `expose === true` | `{ status: error.status, body: { error: error.message, requestId } }` |
| lainnya | `{ status: 500, body: { error: "Terjadi kesalahan di server.", requestId } }` |

<details>
<summary>Petunjuk 1</summary>

`Number("")` menghasilkan 0 dan `Number("80.5")` menghasilkan 80.5. Pola `/^\d+$/`
memastikan teksnya hanya berisi angka.

</details>

<details>
<summary>Petunjuk 2</summary>

`redact` boleh memanggil dirinya sendiri untuk setiap isi. Tangani tiga keadaan
berurutan: array, bukan objek, lalu objek. Ingat bahwa `typeof null` adalah `"object"`.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/keamanan-arsitektur/09-konfigurasi-log.mjs`. Jalankan dari
folder utama repo.

```powershell
node labs/security/keamanan-arsitektur/lab.mjs uji 09
```

Kalau berkasnya belum ada, jalankan `node labs/security/keamanan-arsitektur/lab.mjs siapkan`.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi
baris. Setelah itu, bandingkan dengan [jawaban acuan](acuan.mjs).

## Praktik nyata

Periksa satu repo milikmu:

```powershell
git log --all --oneline -- .env
```

Kalau ada hasil, berkas `.env` pernah masuk ke riwayat. Ganti semua rahasia di dalamnya.
