# SOAL 17 — Ringkas Log Server

**Tahap:** 5. Kasus dunia kerja • **Estimasi:** 30-40 menit

## Tujuan

- Mengolah data teks yang tidak rapi
- Mengabaikan data rusak tanpa membuat program mati

## Masalah

Setiap baris log berformat `YYYY-MM-DD HH:MM:SS [LEVEL] pesan`. Kembalikan `{ jumlah: { INFO, WARN, ERROR }, rusak, errorTerakhir }`. `rusak` = jumlah baris yang tidak sesuai format atau levelnya tidak dikenal. `errorTerakhir` = pesan dari baris ERROR terakhir, atau `null`.

Fungsi yang harus kamu ekspor:

```js
export function ringkasLog(baris) { ... }
```

## Contoh

```js
ringkasLog(['2026-11-21 10:00:01 [INFO] server mulai', 'baris aneh', '2026-11-21 10:00:05 [ERROR] database putus'])  // → { jumlah: { INFO: 1, WARN: 0, ERROR: 1 }, rusak: 1, errorTerakhir: 'database putus' }
```

## Kasus tepi yang wajib ditangani

- Array kosong → semua 0, `errorTerakhir: null`
- Level huruf kecil `[info]` dianggap rusak
- Bukan array → lempar `TypeError`

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 17`. File kerangka disalin ke `progress/workspace/logika/17-ringkas-log.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 17`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

Tulis dulu: seperti apa baris yang **valid**? Satu regex dengan grup penangkap bisa mengambil level dan pesan sekaligus.

</details>

<details><summary>Petunjuk 2</summary>

Jangan biarkan satu baris rusak menghentikan seluruh proses. Ini prinsip penting di sistem nyata.

</details>

<details><summary>Petunjuk 3</summary>

Kamu pernah mengerjakan deteksi anomali log di kuliah: ini versi kecilnya.

</details>

## Setelah lulus

Tambahkan rentang waktu (baris pertama dan terakhir yang valid). Bayangkan ini fitur dasbor monitoring.

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
