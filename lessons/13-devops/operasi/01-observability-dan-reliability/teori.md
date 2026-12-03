# Observability dan Reliability: Tahu Apa yang Terjadi, dan Tetap Berdiri Saat Ada yang Gagal

> Waktu baca: 25 menit. Prasyarat: [aplikasi di production](../../../../docs/software-engineering/performa-produksi/01-aplikasi-di-production/teori.md)
> dan [merancang sistem](../../../../docs/architecture/desain-sistem/01-merancang-sistem/teori.md). Contoh dijalankan dengan
> Node 22 dan Express 4.

## Kenapa ini penting

Di laptop, kamu melihat error langsung di terminal. Di production, pengguna hanya bilang "aplikasinya
error", jam 2 pagi, tanpa detail. **Observability** adalah kemampuan menjawab "apa yang terjadi dan
kenapa" dari data yang dikeluarkan aplikasi. **Reliability** adalah membuat aplikasi tetap berfungsi
walaupun sebagian komponennya gagal, karena sesuatu **pasti** akan gagal.

## Analogi: dasbor mobil dan sabuk pengaman

Dasbor (spidometer, lampu peringatan, catatan perjalanan) memberi tahu kondisi mobil tanpa harus
membuka kap mesin. Sabuk pengaman dan rem ABS tidak mencegah semua kecelakaan, tapi membatasi
akibatnya. Observability adalah dasbornya, reliability adalah sabuk pengamannya.

## 1. Tiga sinyal

| Sinyal | Menjawab | Contoh |
|---|---|---|
| **Log** | Apa yang terjadi pada satu kejadian? | `{"level":"error","requestId":"abc-123","pesan":"koneksi database putus"}` |
| **Metrik** | Bagaimana trennya? | Request per detik, persentase error, waktu respons p95 |
| **Trace** | Ke mana saja satu request pergi, dan berapa lama di masing-masing? | API 40 ms → database 900 ms → email 30 ms |

Metrik memberi tahu **ada** masalah ("error naik ke 8%"), log dan trace membantu menemukan
**kenapa**.

## 2. Log yang bisa dicari: request id

```js
const { randomUUID } = require("node:crypto");

app.use((req, res, next) => {
  req.id = req.get("x-request-id") ?? randomUUID();
  res.set("x-request-id", req.id);
  const mulai = performance.now();
  res.on("finish", () => {
    console.log(JSON.stringify({
      level: res.statusCode >= 500 ? "error" : "info",
      requestId: req.id, method: req.method, url: req.originalUrl,
      status: res.statusCode, ms: Math.round(performance.now() - mulai),
    }));
  });
  next();
});

app.use((err, req, res, next) => {
  console.log(JSON.stringify({ level: "error", requestId: req.id, pesan: err.message }));
  res.status(500).json({ error: { kode: "KESALAHAN_SERVER", pesan: "Terjadi kesalahan", requestId: req.id } });
});
```

Hasil percobaan dengan request ber-header `x-request-id: abc-123` ke endpoint yang error:

```
{"level":"error","requestId":"abc-123","pesan":"koneksi database putus"}
{"level":"error","requestId":"abc-123","method":"GET","url":"/rusak","status":500,"ms":10}
```

Pengguna mendapat pesan umum **beserta** `requestId`. Saat ia melapor "error, kodenya abc-123", kamu
bisa langsung menemukan semua log tentang request itu, tanpa membocorkan detail ke pengguna.

Isi log yang berguna: waktu, level, request id, user id (bukan data pribadinya), apa yang dicoba,
hasil, dan durasi. Yang **tidak** boleh: password, token, isi kartu, data pribadi yang tidak perlu.

## 3. SLI, SLO, dan error budget

- **SLI** (*indicator*): apa yang diukur. Misalnya "persentase request yang dijawab sukses dalam
  < 500 ms".
- **SLO** (*objective*): targetnya. Misalnya "99,9% dalam 30 hari".
- **Error budget**: sisa yang boleh gagal.

| SLO ketersediaan | Boleh tidak tersedia per 30 hari |
|---|---|
| 99% | 432 menit (7,2 jam) |
| 99,9% | 43,2 menit |
| 99,99% | 4,3 menit |

Setiap tambahan angka 9 jauh lebih mahal. Target 100% tidak realistis. Error budget juga alat
keputusan: kalau budget bulan ini hampir habis, tim memprioritaskan stabilitas daripada fitur baru.

## 4. Pola agar tetap berdiri

### Timeout

Jangan menunggu layanan lain selamanya. Request yang menggantung menahan koneksi dan memori, dan
bisa menular ke seluruh aplikasi. Pasang timeout di setiap panggilan jaringan
(`AbortSignal.timeout(ms)`, opsi timeout di driver database).

### Retry dengan backoff dan jitter

```js
async function fetchDenganUlang(url, { percobaan = 3, dasarMs = 200 } = {}) {
  for (let ke = 1; ; ke++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(2000) });
      if (res.status < 500) return res;      // sukses atau 4xx: jangan diulang
      if (ke >= percobaan) return res;
    } catch (err) {
      if (ke >= percobaan) throw err;
    }
    const jeda = dasarMs * 2 ** (ke - 1) + Math.random() * 100; // 200, 400, ... + acak
    await new Promise((r) => setTimeout(r, jeda));
  }
}
```

Hasil percobaan: layanan yang gagal (503) dua kali lalu pulih berhasil di percobaan ke-3 setelah
sekitar 800 ms. Layanan yang menjawab 400 **tidak** diulang (hanya 1 percobaan), karena mengulang
request yang salah tidak akan membuatnya benar.

- **Backoff** (jeda yang makin panjang) memberi waktu layanan untuk pulih.
- **Jitter** (sedikit acak) mencegah ribuan klien mengulang di detik yang sama dan merobohkan layanan
  lagi.
- Hanya ulangi operasi yang aman diulang (*idempotent*). Mengulang "bayar" tanpa kunci idempotensi
  bisa menagih dua kali.

### Degradasi yang anggun

Kalau widget rekomendasi gagal, halaman buku tetap tampil tanpa rekomendasi. Kalau layanan email
mati, peminjaman tetap tercatat dan email dikirim ulang nanti lewat queue. Bagian yang tidak penting
boleh gagal tanpa menjatuhkan fitur utama.

### Graceful shutdown

Setiap deploy menghentikan proses lama. Kalau dimatikan mendadak, request yang sedang berjalan
terputus.

```js
process.on("SIGTERM", () => {
  server.close(() => process.exit(0)); // berhenti menerima koneksi baru, tunggu yang sedang jalan
});
```

Percobaan: request yang butuh 1 detik sedang berjalan saat `SIGTERM` dikirim. Request itu tetap
selesai dengan `{"ok":true}`, request baru ditolak, lalu proses keluar.

## 5. Health check: hidup dan siap

- **Liveness** (`/health`): "prosesku masih hidup?" Kalau gagal, platform me-restart.
- **Readiness** (`/ready`): "aku siap melayani?" Misalnya sudah terhubung ke database. Kalau gagal,
  load balancer berhenti mengirim request ke instance ini sementara, tanpa me-restart.

Jangan membuat liveness memeriksa database. Kalau database lambat, semua instance di-restart
bersamaan dan keadaan menjadi lebih buruk.

## 6. Saat insiden terjadi

1. **Pulihkan dulu**: rollback ke versi sebelumnya, matikan fitur yang bermasalah. Mencari akar
   masalah bisa menunggu.
2. **Komunikasikan**: beri tahu pengguna atau tim bahwa masalah sedang ditangani.
3. **Tulis postmortem tanpa menyalahkan** (*blameless*): apa yang terjadi, dampaknya, kenapa bisa
   lolos, dan apa yang diubah supaya tidak terulang (test baru, alert baru, batas baru).

## Kesalahan umum

- Log berupa kalimat bebas tanpa request id, sehingga tidak bisa ditelusuri.
- Mencatat password atau token.
- Panggilan jaringan tanpa timeout.
- Retry tanpa batas, tanpa jeda, atau untuk error 4xx.
- Mengulang operasi yang tidak aman diulang.
- Liveness check yang bergantung pada database.
- Proses dimatikan tanpa menunggu request yang sedang berjalan.

## Ringkasan

- Log (kejadian), metrik (tren), trace (perjalanan request). Request id menyambungkan semuanya.
- SLO yang realistis dan error budget sebagai alat keputusan.
- Timeout, retry dengan backoff dan jitter untuk error sementara, dan degradasi yang anggun.
- Graceful shutdown menyelesaikan request yang sedang berjalan saat deploy.
- Liveness dan readiness berbeda. Saat insiden: pulihkan, komunikasikan, lalu postmortem.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktik: tambahkan request id, log JSON, timeout, dan graceful shutdown ke proyek portofoliomu.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [keamanan lanjutan](../../../../docs/cybersecurity/lanjutan/01-keamanan-lanjutan/teori.md).
