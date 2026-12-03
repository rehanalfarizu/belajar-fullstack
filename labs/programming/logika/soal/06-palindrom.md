# SOAL 06 — Palindrom

**Tahap:** 2. String dan array • **Estimasi:** 20 menit

## Tujuan

- Menormalkan data sebelum membandingkan
- Memakai dua penunjuk (kiri dan kanan)

## Masalah

Kembalikan `true` jika `teks` dibaca sama dari depan dan belakang, mengabaikan huruf besar-kecil, spasi, dan tanda baca. Hanya huruf dan angka yang dihitung.

Fungsi yang harus kamu ekspor:

```js
export function palindrom(teks) { ... }
```

## Contoh

```js
palindrom('Kasur ini rusak')  // → true
palindrom('A man, a plan, a canal: Panama')  // → true
palindrom('halo')  // → false
```

## Kasus tepi yang wajib ditangani

- String kosong atau tanpa huruf/angka → `true`
- Bukan string → lempar `TypeError`

## Aturan khusus

- Versi utama tanpa `.reverse()`: pakai dua penunjuk.

## Cara mengerjakan

1. Siapkan file: `node labs/programming/logika/cek.mjs mulai 06`. File kerangka disalin ke `progress/workspace/logika/06-palindrom.mjs`.
2. **Tutup soal ini.** Tulis langkahnya dalam bahasa Indonesia sebagai komentar di file itu.
3. Tulis tebakan hasil untuk setiap contoh dan kasus tepi di atas.
4. Tulis kodenya sendiri, tanpa AI.
5. Cek: `node labs/programming/logika/cek.mjs 06`.
6. Tes gagal? Baca pesannya sampai habis, tulis **dua dugaan**, uji keduanya.
7. Setelah semua tes lulus, jelaskan kodemu dengan suara selama 2 menit (lihat `00-cara-berpikir.md`).

## Petunjuk bertingkat

Buka satu per satu, hanya kalau sudah buntu lebih dari 15 menit dan sudah menguji dua dugaan.

<details><summary>Petunjuk 1</summary>

Langkah 1: normalkan teksnya (huruf kecil, buang selain huruf dan angka).

</details>

<details><summary>Petunjuk 2</summary>

Langkah 2: penunjuk `kiri` dari awal dan `kanan` dari akhir, bergerak ke tengah. Kapan berhenti?

</details>

<details><summary>Petunjuk 3</summary>

Kenapa dua penunjuk lebih hemat daripada membuat salinan terbalik? Pikirkan memorinya.

</details>

## Setelah lulus

Teknik dua penunjuk muncul lagi di banyak soal wawancara. Catat polanya di catatanmu.

## DAFTAR PERIKSA

- [ ] Langkah ditulis dalam bahasa Indonesia sebelum kode
- [ ] Semua tes lulus tanpa bantuan AI
- [ ] Bisa menjelaskan kenapa tiap kasus tepi ditangani seperti itu
- [ ] Penjelasan 2 menit direkam (Indonesia lalu Inggris)
- [ ] Ditulis ulang dari file kosong keesokan harinya, dan tetap lulus
