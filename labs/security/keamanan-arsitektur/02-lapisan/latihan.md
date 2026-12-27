# Latihan 02 · Layanan pencatat suhu

**Boleh dimulai setelah** paket `koleksi`.

Isi `createReadingService({ store, now })`. Fungsi ini mengembalikan objek dengan dua
fungsi: `record` dan `latest`.

| Yang diterima | Isinya |
|---|---|
| `store.save(reading)` | Menyimpan satu bacaan |
| `store.findLatest(room)` | Bacaan terakhir, atau `undefined` |
| `now()` | Waktu sekarang dalam milidetik |

## Aturan

- Suhu di bawah -40 atau di atas 85 ditolak dan **tidak disimpan**.
- Bacaan sah disimpan sebagai `{ room, celsius, at }`.
- Lebih dari 30 berstatus `"panas"`. Selain itu `"normal"`.
- `latest` mengembalikan `null` kalau belum ada data.

| Panggilan | Hasil |
|---|---|
| `record("kamar", 30)` | `{ ok: true, status: "normal" }` |
| `record("kamar", 31)` | `{ ok: true, status: "panas" }` |
| `record("kamar", 86)` | `{ ok: false, error: "OUT_OF_RANGE" }` |

<details>
<summary>Petunjuk 1</summary>

Jangan membuat array di dalam layanan. Semua penyimpanan lewat `store`.

</details>

<details>
<summary>Petunjuk 2</summary>

`nilai ?? null` menghasilkan `null` kalau nilainya `undefined`.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/keamanan-arsitektur/02-lapisan.mjs`. Jalankan dari
folder utama repo.

```powershell
node labs/security/keamanan-arsitektur/lab.mjs uji 02
```

Kalau berkasnya belum ada, jalankan `node labs/security/keamanan-arsitektur/lab.mjs siapkan`.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi
baris. Setelah itu, bandingkan dengan [jawaban acuan](acuan.mjs).

## Praktik nyata: keputusan pertamamu

Salin [templat ADR](../templat/adr.md) ke folder kerjamu sebagai `adr-01.md`. Jawab
pertanyaan ini: **di mana pemeriksaan rentang suhu diletakkan, di ESP32 atau di
server?** Bandingkan paling sedikit dua pilihan.

**Selesai kalau** catatanmu menyebut satu kekurangan dari pilihan yang kamu ambil.
