# Pola Pikir Keamanan dan Performa Sejak Hari Pertama

> Waktu baca: 20 menit. Prasyarat: [cara kerja komputer dan web](../../../00-computing-fundamentals/komputer-dan-web/teori.md)
> dan [prinsip software engineering](../02-prinsip-software-engineering/teori.md). Contoh dijalankan
> dengan Node 22 dan Git.

## Kenapa ini penting

Keamanan dan performa sering dianggap urusan "nanti, kalau sudah jago". Kenyataannya, kebiasaan
kecil sejak awal mencegah sebagian besar masalah: tidak commit password, tidak percaya input, dan
mengukur sebelum menebak. Detail teknisnya dipelajari di setiap level (validasi, SQL injection, XSS,
CORS). Topik ini memberi **cara berpikir** yang menyatukan semuanya.

## Analogi: rumah dan pagar

Kamu tidak bisa membuat rumah yang mustahil dibobol. Yang bisa kamu lakukan adalah tahu apa yang
berharga di dalam (asset), siapa yang mungkin berniat jahat (aktor), di mana pintu dan jendelanya
(batas kepercayaan), lalu mengunci yang paling penting lebih dulu. Keamanan adalah **mengelola
risiko**, bukan mencapai "aman 100%".

## 1. Tiga pertanyaan keamanan

Untuk setiap fitur, tanyakan:

1. **Apa yang berharga?** Password, data pribadi, uang, hak admin, kunci API.
2. **Siapa yang bisa menyalahgunakan?** Pengguna iseng, akun yang dicuri, bot, bahkan orang dalam.
3. **Di mana batas kepercayaannya?** Titik tempat data berpindah dari yang tidak dipercaya ke yang
   dipercaya.

```
Browser pengguna  ──────────►  Server-mu  ──────────►  Database
  (TIDAK dipercaya)   batas      (dipercaya)              (dipercaya)
  bisa diubah siapa pun          kode milikmu
```

Semua yang datang dari sisi kiri batas (body, query string, header, cookie, file unggahan, id di URL)
bisa dipalsukan. Validasi frontend hanya untuk kenyamanan. Pemeriksaan sungguhan terjadi **di
server**, tepat setelah data melewati batas.

## 2. Prinsip yang berulang di semua level

| Prinsip | Artinya | Contoh di level berikutnya |
|---|---|---|
| Jangan percaya input | Validasi tipe, panjang, format, dan rentang di server | Zod, Form Request Laravel |
| Data bukan kode | Data pengguna tidak boleh menjadi bagian perintah | Parameterized query (SQL injection), escape HTML (XSS) |
| Hak seminimal mungkin | Setiap pengguna dan sistem hanya mendapat akses yang dibutuhkan | Role, policy, user database tanpa hak `DROP` |
| Periksa kepemilikan | Login saja tidak cukup, cek "ini milikmu?" | IDOR, policy |
| Gagal dengan aman | Saat error, tolak akses dan jangan bocorkan detail | Pesan error umum, `APP_DEBUG=false` |
| Rahasia bukan kode | Password dan kunci tidak ditulis di kode | `.env`, variabel lingkungan |

## 3. Kebersihan rahasia

```
# .gitignore
.env
node_modules/
```

Pastikan `.env` benar-benar diabaikan **sebelum** commit pertama. Cara memeriksanya:

```bash
git check-ignore -v .env
# .gitignore:1:.env    .env      ← artinya diabaikan
```

Dalam percobaan, `git status` setelah itu hanya menampilkan `.gitignore`, tanpa `.env`.

Kalau rahasia sudah terlanjur ter-commit dan ter-push: menghapus file di commit berikutnya **tidak
cukup**, karena riwayat Git masih menyimpannya. **Ganti rahasianya** (buat password atau kunci baru).
Itu langkah pertama dan terpenting.

Kebiasaan lain: rahasia tidak ditulis di log, tidak dikirim lewat chat, dan tidak ditaruh di kode
frontend (semua kode frontend bisa dibaca pengunjung).

## 4. Performa: waktu dan sumber daya

Performa adalah berapa lama pengguna menunggu dan berapa banyak sumber daya (CPU, memori, koneksi
database, kuota) yang terpakai.

### Ukur dulu, baru perbaiki

Menebak bagian mana yang lambat hampir selalu salah. Urutannya:

1. **Ukur**: DevTools (tab Network, Lighthouse), log waktu di server, `console.time`.
2. **Temukan bagian terlambat**: gambar 4 MB? query tanpa index? perulangan O(n²)?
3. **Perbaiki satu hal**.
4. **Ukur lagi** untuk membuktikan perbaikannya bekerja.

### Tetapkan batas

Batas membuat masalah ketahuan lebih awal:

- **Batas jumlah data**: paginasi, `per_page` maksimal 50.
- **Batas waktu tunggu** (*timeout*): jangan menunggu layanan lain selamanya.

```js
try {
  const res = await fetch("https://layanan-lain.test/data", { signal: AbortSignal.timeout(1000) });
} catch (err) {
  if (err.name === "TimeoutError") {
    // tampilkan pesan "layanan sedang lambat", jangan biarkan pengguna menunggu tanpa kabar
  }
}
```

Dalam percobaan dengan server yang butuh 3 detik, request dihentikan setelah sekitar 1.000 ms dengan
error `TimeoutError`.

- **Batas ukuran**: ukuran unggahan, panjang teks, jumlah item di keranjang.

### Rencanakan kegagalan

Semua yang bergantung pada jaringan suatu saat akan gagal: database sibuk, layanan email mati,
internet pengguna putus. Untuk setiap ketergantungan, tanyakan: "kalau ini gagal, apa yang dilihat
pengguna?" Jawaban yang baik: pesan yang jelas, data yang tidak rusak, dan kemampuan mencoba lagi.

## 5. Bereksperimen dengan aman

- Coba hal berisiko di laptop atau database percobaan, **bukan** di data sungguhan.
- Buat backup sebelum mengubah struktur database.
- Perubahan kecil, satu per satu, supaya mudah dibatalkan kalau bermasalah.
- Untuk latihan menyerang, pakai aplikasi yang sengaja dibuat rentan, seperti
  [modul keamanan web](../../../../labs/security/web/README.md) di repo ini. Jangan mencoba di situs
  milik orang lain tanpa izin.

## Kesalahan umum

- "Ini cuma proyek belajar, keamanan nanti saja." Kebiasaan buruk terbawa ke proyek sungguhan.
- Menganggap validasi frontend sudah cukup.
- Commit `.env`, lalu hanya menghapus filenya tanpa mengganti rahasia.
- Mengoptimasi berdasarkan tebakan.
- Request ke layanan lain tanpa timeout.
- Tidak memikirkan apa yang terjadi saat ketergantungan gagal.

## Ringkasan

- Keamanan adalah mengelola risiko: asset, aktor, dan batas kepercayaan.
- Semua yang melewati batas dari pengguna bisa dipalsukan. Periksa di server.
- Data bukan kode, hak seminimal mungkin, cek kepemilikan, gagal dengan aman, rahasia bukan kode.
- Rahasia yang bocor harus diganti, bukan hanya dihapus dari repo.
- Performa: ukur, perbaiki satu hal, ukur lagi. Pasang batas jumlah, waktu, dan ukuran.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Referensi ringkas: [04-security-performance-mindset.md](../../../../docs/cybersecurity/keamanan-dan-performa.md).
- Selanjutnya: [Level 1: dasar web](../../../../docs/frontend/README.md).
