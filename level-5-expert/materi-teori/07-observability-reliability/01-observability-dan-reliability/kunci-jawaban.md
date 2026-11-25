# Kunci Jawaban: Observability dan Reliability

Middleware request id dan log JSON, retry dengan backoff (503 dua kali lalu pulih, dan 400 yang tidak
diulang), serta graceful shutdown dengan `SIGTERM` dicoba dengan Node 22 dan Express 4. Angka error
budget dihitung dengan Python.

---

## Soal 1

a. Metrik · b. Log · c. Trace

## Soal 2

- Setiap request diberi **request id** (dari header `x-request-id` atau dibuat server), yang dicatat
  di setiap baris log tentang request itu dan dikirim balik di header response.
- Log ditulis sebagai JSON satu baris (waktu, level, request id, user id, URL, status, durasi, pesan
  error) supaya bisa dicari.
- Response error berisi pesan umum dan `requestId`, misalnya
  `{"error":{"kode":"KESALAHAN_SERVER","pesan":"Terjadi kesalahan","requestId":"abc-123"}}`. Tampilkan
  kode itu di layar ("Kode: abc-123"), sehingga pengguna bisa menyebutkannya saat melapor.

## Soal 3

a. Budget 99,9% per 30 hari = 43,2 menit. Sisa = 43,2 − 35 = **8,2 menit**.
b. Budget hampir habis. Merilis fitur berisiko bisa melewati SLO. Pertimbangkan menunda, atau merilis
   bertahap (sebagian pengguna dulu, dengan feature flag) dan dengan rencana rollback yang sudah diuji.
   Fokus dulu pada penyebab gangguan minggu ini.

## Soal 4

Masalah:

1. Tidak ada batas percobaan, sehingga bisa mengulang selamanya.
2. Tidak ada jeda, sehingga menghantam layanan yang sedang kesulitan bertubi-tubi.
3. Tidak ada timeout, sehingga satu percobaan bisa menggantung lama.
4. Status 4xx/5xx tidak ditangani (fetch tidak melempar error untuknya), dan error yang tidak perlu
   diulang tidak dibedakan.

Aturan yang lebih baik: batasi jumlah percobaan (misalnya 3), pasang timeout per percobaan, ulangi
hanya untuk error jaringan, timeout, dan 5xx (atau 429), jangan untuk 4xx lain, beri jeda yang makin
panjang dengan sedikit acak (backoff + jitter), dan hanya untuk operasi yang aman diulang.

## Soal 5

Request pertama mungkin sebenarnya **berhasil** di server, tapi jawabannya hilang di jaringan.
Mengulang begitu saja bisa menagih dua kali. Yang dibutuhkan: **kunci idempotensi**, yaitu id unik
per percobaan bayar yang dikirim klien (misalnya header `Idempotency-Key`). Server mencatat kunci
yang sudah diproses dan mengembalikan hasil yang sama untuk kunci yang sama, tanpa memproses ulang.

## Soal 6

**Graceful shutdown.** Saat platform mengirim `SIGTERM`, aplikasi harus berhenti menerima koneksi
baru, menunggu request yang sedang berjalan selesai (`server.close(callback)`), menutup koneksi
database, lalu keluar. Dalam percobaan, request 1 detik yang sedang berjalan saat `SIGTERM` tetap
selesai dengan sukses.

## Soal 7

Liveness check gagal karena database lambat, sehingga platform menganggap setiap instance "mati" dan
me-restart semuanya. Instance yang baru menyala juga gagal liveness, dan seterusnya. Padahal masalahnya
ada di database, dan restart tidak membantu, malah menambah beban saat semuanya menyambung ulang.

Perbaikan: liveness hanya memeriksa proses itu sendiri (misalnya `/health` langsung menjawab `ok`).
Pemeriksaan database dipindah ke **readiness** (`/ready`), yang membuat load balancer berhenti
mengirim request sementara, tanpa me-restart.
