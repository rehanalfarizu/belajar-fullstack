# Latihan 08 · Tabel hak akses

**Boleh dimulai setelah** paket `koleksi`.

## Bagian A: `can(user, action, device)`

| Aksi | admin | teknisi | pemilik perangkat | orang lain |
|---|---|---|---|---|
| `"read"` | ya | ya | ya | tidak |
| `"update"` | ya | tidak | ya | tidak |
| `"delete"` | ya | tidak | tidak | tidak |
| selain itu | tidak | tidak | tidak | tidak |

`user` bernilai `null` kalau belum masuk, dan hasilnya selalu `false`. Pemilik adalah
pengguna dengan `user.id` sama dengan `device.ownerId`.

## Bagian B: `readDevice(user, id, devices)`

| Keadaan | Hasil |
|---|---|
| Belum masuk | `{ status: 401 }` |
| Perangkat tidak ada | `{ status: 404 }` |
| Ada, tetapi tidak boleh dibaca | `{ status: 404 }` |
| Boleh | `{ status: 200, device }` |

<details>
<summary>Petunjuk 1</summary>

Tulis satu `if` atau satu `case` untuk setiap baris tabel. Kembalikan `false` di paling
akhir.

</details>

<details>
<summary>Petunjuk 2</summary>

Bagian B memakai fungsi `can`. Jangan menulis ulang aturannya.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/keamanan-arsitektur/08-otorisasi.mjs`. Jalankan dari
folder utama repo.

```powershell
node labs/security/keamanan-arsitektur/lab.mjs uji 08
```

Kalau berkasnya belum ada, jalankan `node labs/security/keamanan-arsitektur/lab.mjs siapkan`.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi
baris. Setelah itu, bandingkan dengan [jawaban acuan](acuan.mjs).

## Praktik nyata

Tambahkan peran `tamu` yang hanya boleh membaca perangkat dengan `isPublic: true`.
Tulis dulu barisnya di tabel, lalu ujinya, baru kodenya. Pastikan uji lama tetap lulus.
