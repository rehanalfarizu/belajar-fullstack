# SOAL 12 — Dua Angka dengan Jumlah Tertentu

**Tahap:** 3. Objek, Map, dan frekuensi • **Estimasi:** 25-35 menit

## Tujuan

- Mengganti perulangan bersarang O(n²) dengan `Map` O(n)
- Soal wawancara klasik (Two Sum)

## Masalah

Kembalikan indeks `[i, j]` (i < j) dari dua angka yang jumlahnya sama dengan `target`. Jika ada beberapa pasangan, kembalikan pasangan dengan `j` terkecil.

Fungsi yang harus kamu ekspor:

```js
export function duaAngkaJumlah(angka, target) { ... }
```

## Contoh

```js
duaAngkaJumlah([2, 7, 11, 15], 9)  // → [0, 1]
duaAngkaJumlah([3, 3], 6)  // → [0, 1]
duaAngkaJumlah([1, 2], 10)  // → null
```

## Kasus tepi yang wajib ditangani

- Tidak ada pasangan → `null`
- Satu elemen tidak boleh dipakai dua kali
- Bukan array atau target bukan angka → lempar `TypeError`

## Aturan khusus

- Kerjakan dua versi: dulu perulangan bersarang, lalu versi `Map`. Simpan keduanya di file yang sama, ekspor versi `Map`.

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 12`. File kerangka disalin ke `progress/workspace/logika/12-dua-angka-jumlah.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 12`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

Versi bersarang: untuk tiap `i`, cek semua `j > i`. Berapa langkah untuk 10.000 angka?

</details>

<details><summary>Petunjuk 2</summary>

Versi `Map`: saat di angka `x`, pasangan yang dicari adalah `target - x`. Sudah pernah lihat? Simpan `nilai → indeks`.

</details>

<details><summary>Petunjuk 3</summary>

Kenapa menyimpan ke `Map` dilakukan **setelah** mengecek? Coba dengan `[3, 3]` dan target 6.

</details>

## Setelah lulus

Jelaskan dengan suara: kenapa versi `Map` lebih cepat, dan apa harganya (memori)? Ini pertanyaan wawancara yang sangat umum.

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
