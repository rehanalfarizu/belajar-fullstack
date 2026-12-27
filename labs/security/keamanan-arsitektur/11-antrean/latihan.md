# Latihan 11 · Penerima data sensor

**Boleh dimulai setelah** `asinkron`.

Isi `createIngest({ capacity, handle })`.

## `submit(message)`

| Keadaan, diperiksa berurutan | Hasil |
|---|---|
| `message.id` sudah pernah diterima | `"duplikat"` |
| Jumlah yang menunggu sudah `capacity` | `"penuh"` |
| Selain itu, masukkan ke antrean | `"diterima"` |

Pesan yang ditolak karena penuh boleh dikirim lagi nanti dan harus bisa diterima.

## `drain()`

- Olah pesan satu per satu dengan `await handle(message)`, dari yang paling lama.
- Kalau `handle` gagal, pesan itu tetap paling depan dan pengolahan berhenti.
- Hasilnya jumlah pesan yang selesai pada pemanggilan ini.

Contoh: antrean `a, b, c` dan `b` gagal. `drain()` menghasilkan 1, dan yang tersisa
`b, c`.

<details>
<summary>Petunjuk 1</summary>

Lihat pesan terdepan dengan `waiting[0]`. Hapus dengan `waiting.shift()` **setelah**
berhasil.

</details>

<details>
<summary>Petunjuk 2</summary>

Kapan ID dicatat ke `seen`? Coba telusuri kasus antrean penuh dengan tabel.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/keamanan-arsitektur/11-antrean.mjs`. Jalankan dari
folder utama repo.

```powershell
node labs/security/keamanan-arsitektur/lab.mjs uji 11
```

Kalau berkasnya belum ada, jalankan `node labs/security/keamanan-arsitektur/lab.mjs siapkan`.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi
baris. Setelah itu, bandingkan dengan [jawaban acuan](acuan.mjs).

## Praktik nyata: hitung sistemmu

Tulis `kapasitas.md` untuk pemantau suhu yang ingin kamu buat: jumlah sensor, jarak
kiriman, pesan per detik, dan ukuran data per tahun. Lalu buat ADR kedua: **monolit
modular atau beberapa layanan?** Pakai angkamu sebagai alasan.
