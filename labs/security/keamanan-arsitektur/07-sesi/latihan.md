# Latihan 07 · Sesi dan pembatas

**Boleh dimulai setelah** `node-http`. Logikanya bisa dicoba setelah `koleksi`.

## Bagian A: `createSessions({ now, ttlMs })`

| Fungsi | Yang dilakukan |
|---|---|
| `create(userId)` | Mengembalikan token 64 karakter hex dari 32 byte acak |
| `read(token)` | Mengembalikan `userId`, atau `null` kalau tidak dikenal atau habis |
| `revoke(token)` | Menghapus satu sesi |

Dengan `ttlMs` 1000, sesi berlaku pada milidetik 999 dan berakhir pada milidetik 1000.

## Bagian B: `createLoginLimiter({ now, max, windowMs })`

| Fungsi | Yang dilakukan |
|---|---|
| `fail(key)` | Mencatat satu kegagalan |
| `isBlocked(key)` | `true` kalau kegagalan sudah mencapai `max` di jendela ini |
| `succeed(key)` | Menghapus catatan |

Jendela dimulai pada **kegagalan pertama** dan panjangnya `windowMs`. Setelah habis,
hitungan mulai lagi dari nol.

<details>
<summary>Petunjuk 1</summary>

Simpan objek di `Map`: `{ userId, expiresAt }` untuk sesi dan `{ count, startedAt }`
untuk pembatas.

</details>

<details>
<summary>Petunjuk 2</summary>

Buat satu fungsi kecil yang mengembalikan catatan kegagalan **hanya kalau jendelanya
masih berlaku**. `fail` dan `isBlocked` memakai fungsi yang sama.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/keamanan-arsitektur/07-sesi.mjs`. Jalankan dari
folder utama repo.

```powershell
node labs/security/keamanan-arsitektur/lab.mjs uji 07
```

Kalau berkasnya belum ada, jalankan `node labs/security/keamanan-arsitektur/lab.mjs siapkan`.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi
baris. Setelah itu, bandingkan dengan [jawaban acuan](acuan.mjs).

## Praktik nyata

Buka salah satu situs tempat kamu masuk, lalu buka DevTools (`F12`) → **Application** →
**Cookies**. Cari cookie yang bertanda `HttpOnly`, `Secure`, dan `SameSite`. Catat
**nama** kolomnya saja. Jangan menyalin atau membagikan nilai cookie, karena nilai itu
setara dengan akunmu.
