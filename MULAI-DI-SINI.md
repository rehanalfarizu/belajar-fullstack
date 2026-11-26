# Mulai di Sini

Buka file ini setiap kali mulai belajar. Kamu tidak perlu membuka file lain untuk tahu harus mengerjakan
apa.

## Langkah sekarang

**HTML → [Kelas HTML](level-1-dasar-web/kelas-html/README.md)**, mulai dari Bab 1, kerjakan berurutan.

## Jalur dari awal sampai expert

Setiap kelas memakai pola yang sama. Satu bab = satu folder:

```
bab-01-.../
├── materi.md   1. baca: penjelasan, kode contoh, penjelasan kode baris demi baris
├── contoh/     2. jalankan dan ubah-ubah
├── latihan/    3. kerjakan: file soal sudah disiapkan, pemanasan → Level 1 → 2 → 3
└── kunci.md    4. buka terakhir
```

Tiga bab terakhir setiap kelas adalah proyek:

- **Proyek berkelanjutan:** satu aplikasi perpustakaan yang tumbuh dari kelas ke kelas. Di HTML masih
  halaman polos, di CSS diberi tampilan, di JavaScript menjadi interaktif, lalu datanya pindah ke server
  dan database buatanmu sendiri, sampai akhirnya online, teruji, dan terpantau.
- **Proyek latihan:** soal panjang dengan kunci, menggabungkan beberapa bab.
- **Proyek mandiri:** brief dari **usaha nyata** di sekitarmu, tanpa kunci, dinilai dengan rubrik dan
  tanggapan pemiliknya. Usaha yang sama dipakai dari kelas ke kelas, jadi di akhir jalur kamu punya satu
  produk nyata untuk portofolio.

| Langkah | Kelas | Status |
|---|---|---|
| 1 | Git: [level-0-dasar-engineering/materi-git-github](level-0-dasar-engineering/materi-git-github/) | siap |
| **2** | **[HTML](level-1-dasar-web/kelas-html/README.md)** ← sekarang | siap |
| 3 | [CSS](level-1-dasar-web/kelas-css/README.md) | siap |
| 4 | [JavaScript](level-1-dasar-web/kelas-javascript/README.md), dengan [modul logika](modul-logika-problem-solving/) | siap |
| 5 | [TypeScript](level-1-dasar-web/kelas-typescript/README.md) | kerangka |
| 6 | [Backend Node.js + SQL](level-2-backend-nodejs/kelas-node/README.md) (Laravel: [jalur alternatif](level-2-backend-laravel/kelas-laravel/README.md), kerangka) | siap |
| 7 | [Frontend React](level-3-frontend-react/kelas-react/README.md) (Vue: [jalur alternatif](level-3-frontend-vue/kelas-vue/README.md), kerangka) | siap |
| 8 | [Fullstack dan deploy](level-4-fullstack-integrasi/kelas-fullstack/README.md), dengan [modul keamanan](modul-keamanan-web/) | kerangka |
| 9 | [Expert: kualitas dan skala](level-5-expert/kelas-expert/README.md) | kerangka |

"Kerangka" artinya rencana bab dan proyeknya sudah ada, isinya dibuat sebelum kamu sampai di sana. Jangan
buka dulu kelas yang belum waktunya.

Jadwal per minggu ada di dokumen **Rencana 20 Minggu**
([buka](https://claude.ai/artifact/KaJhiJsPkxKhs5RMYqa5Zk)). Pindah langkah hanya kalau bukti lulus kelas
itu sudah bisa kamu tunjukkan. Kalau terlambat, geser jadwalnya, jangan lompati buktinya.

## Alat yang dipakai

Semua kelas memakai satu standar: bahasa pemrograman dipasang di laptop, database dijalankan dengan
Docker (`docker compose up -d` dari root repo), tanpa XAMPP/Laragon. Daftar alat, cara pasang, dan
masalah yang sering terjadi ada di [STANDAR-LINGKUNGAN.md](STANDAR-LINGKUNGAN.md). Docker baru dibutuhkan
mulai Kelas Node bab 7.

## Cara belajar supaya masuk ke otak

1. **Tebak dulu, baru jalankan.** Sebelum membuka hasil di browser, tulis tebakanmu. Salah tebak adalah
   saat paling banyak belajar.
2. **Ketik sendiri.** Jangan copy-paste, termasuk dari contoh.
3. **Tutup, lalu ulangi dari ingatan.** Setelah satu latihan selesai, hapus kodenya dan tulis ulang tanpa
   melihat. Kalau tidak bisa, berarti belum paham, baru hafal.
4. **Jelaskan dengan kata sendiri.** Tulis di jurnal seolah menjelaskan ke teman. Kalau tidak bisa
   menjelaskannya, kamu belum memahaminya.
5. **Ulangi yang lama.** Seminggu setelah satu bab selesai, kerjakan lagi Level 2-nya dari nol tanpa
   melihat jawabanmu yang lama.
6. **Bongkar dengan alat, bukan menebak acak.** DevTools, `console.log`, debugger. Tulis dugaan, uji,
   catat hasilnya.

## Aturan memakai AI

1. **Saat mengerjakan soal: tidak boleh.** Tulis versimu sendiri dulu, walau jelek dan salah.
2. **Kalau buntu:** tulis dulu di jurnal apa yang kamu harapkan, apa yang terjadi, dan dua dugaan yang
   sudah kamu uji. Setelah itu boleh minta petunjuk atau pertanyaan pancingan, bukan kode jadi.
3. **Setelah soal selesai dan jalan: boleh.** Minta review, minta kasus tepi yang terlewat, atau minta
   dijelaskan beda versimu dengan kunci.

## Setiap sesi

1. Buka [latihan-saya/JURNAL.md](latihan-saya/JURNAL.md), baca baris **Mulai dari** di entri terakhir.
2. Kerjakan bab berikutnya.
3. Commit, lalu tulis entri jurnal baru di paling atas.

## Hal lain di repo ini

- `latihan-saya/`: jurnal dan latihan di luar kelas (catatan Git, latihan Inggris).
- `materi-teori/`, `materi-praktikum/`, dan `tutorial/` di dalam setiap level: bahan lama yang sedang
  dipindah ke kelas. Setiap folder kelas menyebut bahan lama mana yang dipakai. Setelah kelasnya selesai
  dibuat, bahan lama itu dihapus.
