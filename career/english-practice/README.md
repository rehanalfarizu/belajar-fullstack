# Latihan Inggris untuk TMU (dan untuk memahami kode)

Paket ini melengkapi `START-HERE.md`. Satu ritme: belajar kode, lalu
menjelaskannya dengan suara.

## Isi folder

| File | Fungsi |
|---|---|
| `kartu.json` | Kartu kalimat Indonesia ke Inggris (perkenalan, proyek, tektokan, wawancara, jelaskan kode) |
| `kuis.mjs` | Kuis di terminal dengan pengulangan berjarak. Tanpa instalasi, cukup Node |
| `jelaskan-kode.md` | Kerangka menjelaskan kode, pola kalimat, istilah per minggu |
| `skrip-speaking.md` | Tiga skrip: perkenalan, TwinSpace, kenapa lab ini |
| `log-speaking.md` | Catatan tiap sesi bicara |

## Ritme harian (sekitar 45 menit, Senin sampai Sabtu)

1. 10 menit: `node kuis.mjs` di terminal VS Code (Terminal, New Terminal), dari folder ini.
2. 10 menit: shadowing, yaitu menirukan satu audio Inggris pendek bersamaan.
3. 15 menit: latihan bicara (skrip, chatbot suara, atau teman).
4. 10 menit: tulis tiga kalimat baru dari proyekmu dalam bahasa Inggris, ucapkan, lalu masukkan ke `kartu.json`.

Jumat: setelah uji tertutup, rekam penjelasan kode 2 menit pakai kerangka di `jelaskan-kode.md`.

## Cara memakai kuis

```bash
node kuis.mjs                  # sesi normal: kartu jatuh tempo + 5 kartu baru
node kuis.mjs --tag=tektokan   # hanya satu kelompok
node kuis.mjs --semua          # ulangi semua, tanpa jadwal
node kuis.mjs --max=10 --baru=3
```

- Baca Indonesianya, ucapkan jawabanmu **dengan lantang**, baru tekan Enter untuk melihat jawaban.
- `y` hanya kalau kamu lancar tanpa ragu. `n` kalau ragu sedikit pun. Jujur lebih berguna daripada skor bagus.
- Kartu `y` muncul lagi dalam 1, 3, 7, 14, lalu 30 hari. Kartu `n` kembali ke awal.
- Kemajuan tersimpan di `progress.json`. Hapus file itu kalau mau mulai dari nol.
- Kartu dikelompokkan dengan `tag` supaya mudah dipilih.

## Menambah kartu sendiri

Buka `kartu.json` dan tambahkan satu objek:

```json
{"id":"x01","tag":"jelaskan-kode","indo":"...","inggris":"..."}
```

`id` harus unik. Kartu terbaik berasal dari kalimat yang kamu pakai sendiri di
proyekmu, jadi tulis ulang kalimat milikmu, jangan salin mentah.

## Aturan penting

- Soal kode tetap dikerjakan tanpa AI (lihat `START-HERE.md`).
- Latihan bicara boleh memakai chatbot suara. Minta ia bersikap ketat dan beri satu koreksi per jawaban.
- Jangan membaca jawaban dari layar saat latihan bicara. Pakai poin singkat saja.
- Tanyakan ke Pak Kusnawi dulu tentang skor minimal dan batas daftar, supaya jadwal tidak meleset.
