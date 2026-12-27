# Latihan 12 · Pesan perangkat yang ditandatangani

**Boleh dimulai setelah** paket `koleksi`. Lebih terasa gunanya setelah bab 06 dan 07.

Bentuk pesan: `{ deviceId, at, nonce, celsius }`. `at` adalah waktu dalam milidetik.
Fungsi `toText` sudah tersedia dan tidak perlu diubah.

## Bagian A: `signMessage(secret, message)`

HMAC SHA-256 dari `toText(message)`, ditulis dalam hex.

## Bagian B: `createVerifier({ secrets, now, maxAgeMs }).verify(message, signature)`

Periksa berurutan dan kembalikan yang pertama cocok:

| Urutan | Keadaan | Hasil |
|---|---|---|
| 1 | `deviceId` tidak ada di `secrets` | `"perangkat-asing"` |
| 2 | Tanda tangan salah, kosong, atau pendek | `"tanda-tangan-salah"` |
| 3 | Selisih waktu lebih dari `maxAgeMs`, ke belakang atau ke depan | `"kedaluwarsa"` |
| 4 | `nonce` sudah dipakai perangkat yang sama | `"ulang"` |
| 5 | Lolos semua. Catat nonce-nya | `"sah"` |

Dengan `maxAgeMs` 5000, selisih tepat 5000 masih sah dan 5001 kedaluwarsa.

<details>
<summary>Petunjuk 1</summary>

`createHmac("sha256", kunci).update(teks).digest("hex")`. Untuk selisih waktu ke dua
arah, pakai `Math.abs`.

</details>

<details>
<summary>Petunjuk 2</summary>

`timingSafeEqual` menerima dua Buffer dengan panjang sama. Ubah `signature` menjadi
teks dulu supaya `undefined` tidak menghentikan program, lalu bandingkan panjangnya.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/keamanan-arsitektur/12-perangkat.mjs`. Jalankan dari
folder utama repo.

```powershell
node labs/security/keamanan-arsitektur/lab.mjs uji 12
```

Kalau berkasnya belum ada, jalankan `node labs/security/keamanan-arsitektur/lab.mjs siapkan`.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi
baris. Setelah itu, bandingkan dengan [jawaban acuan](acuan.mjs).

## Praktik nyata

Buat dua berkas: `pengirim.mjs` mencetak pesan beserta tanda tangannya sebagai JSON, dan
`penerima.mjs` memeriksanya. Coba empat serangan: ubah suhu, ganti `deviceId`, kirim
ulang, dan pakai pesan yang berumur satu jam. Catat jawaban `penerima.mjs` untuk
masing-masing.
