# Modul Logika dan Pemecahan Masalah

Modul ini melatih cara berpikir di balik semua kode: memahami masalah,
memecahnya, menulis langkah, menangani kasus tepi, dan membuktikan kodemu
benar. Bahasanya JavaScript, karena itu yang kamu pakai di Level 1 dan Vue.

Kenapa modul ini ada: materi Level 0–5 fokus ke web (Laravel, Vue, keamanan).
Yang belum ada adalah latihan logika rutin yang membangun pola pikir, dan
kemampuan itu juga dipakai dalam tes pemrograman dan wawancara untuk posisi pemula.

## Isi

| File | Isi |
|---|---|
| `00-cara-berpikir.md` | **Baca pertama.** Empat langkah, pseudocode, tabel telusur, kasus tepi, metode dua dugaan, Big-O sederhana |
| `KRITERIA-DUNIA-KERJA.md` | Kemampuan yang dinilai perusahaan dan di mana melatihnya di repo ini |
| `soal/` | 20 soal bertahap |
| `kerangka/` | File awal tiap soal (jangan diedit, disalin otomatis) |
| `tes/` | Tes otomatis (jangan diedit) |
| `cek.mjs` | Alat untuk memulai soal dan menjalankan tes |

## 20 soal dalam 5 tahap

| Tahap | Soal | Yang dilatih |
|---|---|---|
| 1. Kondisi dan perulangan | 01 nilai huruf, 02 jumlah genap, 03 tahun kabisat, 04 pola segitiga | `if`, perulangan, akumulator, validasi input |
| 2. String dan array | 05 balik kata, 06 palindrom, 07 terbesar kedua, 08 hitung vokal | Memecah string, dua penunjuk, satu kali telusur |
| 3. Objek, Map, frekuensi | 09 frekuensi kata, 10 kelompokkan, 11 hapus duplikat, 12 dua angka jumlah | Menghitung, mengelompokkan, `Set`, `Map`, O(n²) ke O(n) |
| 4. Rekursi, cari, urut | 13 faktorial, 14 pencarian biner, 15 urutkan, 16 ratakan | Rekursi, membagi dua, algoritma pengurutan |
| 5. Kasus dunia kerja | 17 ringkas log, 18 validasi formulir, 19 paginasi, 20 ringkas transaksi | Data rusak, validasi server, API, gabungan semuanya |

## Cara memakai

Semua perintah dijalankan dari folder utama `belajar-fullstack`:

```bash
node labs/programming/logika/cek.mjs mulai 01   # siapkan file jawaban soal 01
node labs/programming/logika/cek.mjs 01         # cek jawabanmu
node labs/programming/logika/cek.mjs semua      # lihat kemajuan semua soal
node labs/programming/logika/cek.mjs ulang 01   # besok: tulis ulang dari kosong
```

Jawabanmu tersimpan di `progress/workspace/logika/`, sesuai aturan repo: folder
bahan dibaca, folder `progress/workspace` milikmu.

## Rutinitas per soal

1. Baca soal, lalu **tutup**.
2. Tulis langkah dalam bahasa Indonesia sebagai komentar.
3. Tulis tebakan hasil untuk contoh dan kasus tepi.
4. Tulis kode tanpa AI.
5. `cek.mjs NN`. Gagal? Dua dugaan, uji satu per satu.
6. Lulus? Jelaskan dengan suara 2 menit.
7. Besok: `cek.mjs ulang NN`, tulis lagi dari kosong.

## Aturan AI (sama dengan START-HERE.md)

- Saat mengerjakan: **tidak boleh**.
- Buntu lebih dari 15 menit: buka petunjuk bertingkat di soal, satu per satu.
- Masih buntu setelah semua petunjuk dan dua dugaan: boleh minta AI memberi
  **pertanyaan atau satu petunjuk**, bukan kode.
- Setelah tes lulus: boleh minta review, kasus tepi yang terlewat, atau cara lain.

Ukuran jujurnya: berapa soal yang lulus tanpa bantuan? Catat di ulasan
mingguan `progress/workspace/JURNAL.md`.

## Menyisipkan ke jadwal

Modul ini **tambahan kecil**, bukan pengganti jadwal utama:

- **15–25 menit per hari**, di awal sesi belajar (otak masih segar),
  Senin sampai Kamis. Satu soal bisa butuh dua sesi, itu normal.
- Kira-kira satu tahap per 1–2 minggu, jadi 20 soal selesai dalam 6–8 minggu.
- Tahap 1–2 cocok mulai sekarang. Tahap 3 bersamaan dengan soal JavaScript
  minggu 3–4. Tahap 5 cocok sebelum atau bersamaan dengan Laravel (minggu 5–8),
  karena soal 18 dan 19 adalah versi kecil dari validasi dan paginasi API.
- Kalau minggu itu padat, potong modul ini dulu, bukan modul keamanan.

## Setelah 20 soal selesai

Lanjutkan satu soal kecil per hari di situs latihan seperti Exercism atau
Codewars (tingkat mudah), dengan rutinitas yang sama.
