# Latihan Saya

Folder ini milikmu: jurnal belajar dan latihan yang **tidak** punya tempat di kelas.

Latihan kelas dikerjakan langsung di folder `latihan/` setiap bab, karena file soal dan uji otomatisnya
sudah disiapkan di sana (Kelas HTML, CSS, JavaScript, Node, React, dan kelas berikutnya). Jadi riwayat
Git-mu tetap menunjukkan perjalanan belajar, di folder kelas maupun di sini.

Panduan menulis kode dan menyusun folder:
[Kode yang Rapi dan Folder yang Teratur](../../docs/software-engineering/fondasi/06-kode-rapi-dan-struktur-folder.md).

## Struktur

```text
progress/workspace/
├── README.md          ← kamu di sini
├── JURNAL.md          ← satu entri setiap sesi
├── .prettierrc.json   ← aturan format otomatis
├── 01-fondasi/        catatan Git dan latihan Level 0
└── inggris-tmu/       latihan bahasa Inggris
```

Tambahkan folder baru di sini hanya untuk latihan di luar kelas, misalnya soal dari
[modul logika](../../labs/programming/logika/README.md) yang ingin kamu ulang dari nol. Proyek portofolio
dan proyek mandiri dibuat di **repo GitHub terpisah**, karena itu yang akan kamu tunjukkan ke perusahaan.

## Aturan penamaan

- Nama file latihan = nama file soalnya. `soal/03-fizzbuzz.md` dikerjakan di
  `03-fizzbuzz.js`. Jadi kamu selalu tahu file ini menjawab soal yang mana.
- Satu soal = satu file. Mini proyek = satu folder.
- Huruf kecil dan tanda hubung untuk folder. Tanpa spasi.

## Alur satu sesi

**Membuka sesi (5 menit)**

1. Buka `JURNAL.md`, baca entri paling atas, terutama baris **Mulai dari**.
2. Tulis dari ingatan apa yang kamu pelajari sesi kemarin (tanpa membuka file).
3. Buka `START-HERE.md` dan bab yang sedang dikerjakan.

**Inti sesi (75 menit)** — baca materi → tebak hasil → kerjakan latihan → jalankan uji →
coba input aneh.

**Menutup sesi (10 menit)**

1. Jalankan sekali lagi, pastikan tidak error.
2. Format dengan Prettier.
3. Cek [checklist sebelum commit](../../docs/software-engineering/fondasi/06-kode-rapi-dan-struktur-folder.md#6-daftar-periksa-sebelum-commit).
4. Commit dengan format `jenis: ringkasan`, misalnya
   `feat: soal 03 fizzbuzz dengan validasi input`.
5. Tulis entri jurnal di **paling atas** `JURNAL.md`, termasuk **Mulai dari**.

**Sesi terakhir tiap minggu** — tambahkan review mingguan di jurnal, centang
checklist di rencana, lalu pilih satu file paling berantakan minggu itu dan
rapikan.

## Prettier di VS Code

1. Pasang ekstensi **Prettier - Code formatter**.
2. Buka Settings, cari *Format On Save*, centang.
3. Cari *Default Formatter*, pilih Prettier.

File `.prettierrc.json` di folder ini otomatis dipakai untuk semua file di
dalam `progress/workspace/`.

## Kalau buntu

Ikuti aturan 30 menit di rencana. Sebelum bertanya ke siapa pun, tulis di
jurnal: apa yang diharapkan, apa yang terjadi, dan dua dugaan yang sudah dicoba.
Menulis ini saja sering membuat jawabannya ketemu sendiri.
