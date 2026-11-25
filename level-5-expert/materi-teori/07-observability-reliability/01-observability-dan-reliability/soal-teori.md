# Soal Teori: Observability dan Reliability

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Sinyal mana?

a. Ingin tahu apakah persentase error naik setelah deploy kemarin.
b. Ingin tahu kenapa request milik satu pengguna gagal pukul 14.03.
c. Ingin tahu bagian mana dari satu request checkout yang paling lama.

## Soal 2: Laporan pengguna

Pengguna mengirim screenshot "Terjadi kesalahan" tanpa detail lain. Bagaimana desain log dan response
error yang membuatmu bisa menemukan penyebabnya dengan cepat, tanpa membocorkan detail ke pengguna?

## Soal 3: Error budget

Tim menetapkan SLO 99,9% per 30 hari. Minggu ini sudah ada gangguan total 35 menit.

a. Berapa sisa error budget-nya?
b. Tim ingin merilis fitur besar yang berisiko besok. Apa pertimbanganmu?

## Soal 4: Retry

```js
async function ambil(url) {
  while (true) {
    try { return await fetch(url); } catch { /* coba lagi */ }
  }
}
```

Sebutkan empat masalahnya. Tulis versi yang lebih baik dalam bentuk daftar aturan.

## Soal 5: Mengulang pembayaran

Kenapa request `POST /api/bayar` tidak boleh di-retry otomatis begitu saja? Apa yang dibutuhkan supaya
aman diulang?

## Soal 6: Deploy memutus request

Setiap deploy, beberapa pengguna mendapat error karena request mereka terputus di tengah jalan. Apa
yang kurang di aplikasi?

## Soal 7: Health check

Liveness check aplikasi memeriksa koneksi database. Suatu pagi database lambat 2 menit, dan semua
instance aplikasi di-restart berulang-ulang. Kenapa, dan bagaimana memperbaikinya?
