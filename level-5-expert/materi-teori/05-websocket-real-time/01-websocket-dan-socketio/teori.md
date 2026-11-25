# Real-time: WebSocket, Socket.IO, dan SSE

> Waktu baca: 25 menit. Prasyarat: [HTTP dan REST](../../../../level-2-backend-nodejs/materi-teori/02-express-rest-api/01-http-dan-rest/teori.md)
> dan [alur login fullstack](../../../../level-4-fullstack-integrasi/materi-teori/03-auth-fullstack/01-alur-login-fullstack/teori.md).
> Contoh dijalankan dengan Node 22, `ws` 8, Socket.IO 4, dan Chromium (untuk SSE).

## Kenapa ini penting

HTTP biasa bekerja seperti surat: klien bertanya, server menjawab, selesai. Server tidak bisa
menghubungi klien duluan. Untuk chat, notifikasi, antrean, atau dashboard yang berubah terus, kita
butuh jalur yang tetap terbuka supaya server bisa **mendorong** data kapan saja.

## Analogi: surat, telepon, dan radio

- **HTTP biasa**: surat. Mau tahu kabar baru, kirim surat lagi (polling).
- **WebSocket**: telepon. Sekali tersambung, dua pihak bisa bicara kapan saja.
- **SSE** (*Server-Sent Events*): radio. Server terus menyiarkan, klien hanya mendengar.

## 1. Memilih cara

| Kebutuhan | Pilihan |
|---|---|
| Data jarang berubah, boleh telat beberapa detik | Polling biasa (`fetch` setiap 30 detik) |
| Server mengirim kabar satu arah: notifikasi, posisi antrean, progres | **SSE** |
| Dua arah, cepat: chat, kolaborasi, game | **WebSocket** / Socket.IO |

Jangan langsung memakai WebSocket kalau polling sudah cukup. Koneksi yang selalu terbuka punya biaya
di server.

## 2. WebSocket dasar dengan `ws`

```js
const http = require("http");
const { WebSocketServer, WebSocket } = require("ws");

const server = http.createServer();
const wss = new WebSocketServer({ server });

wss.on("connection", (socket) => {
  socket.on("message", (data) => {
    const teks = data.toString();
    for (const klien of wss.clients) {
      if (klien.readyState === WebSocket.OPEN) klien.send(`siaran: ${teks}`);
    }
  });
});

server.listen(4000);
```

Di browser:

```js
const ws = new WebSocket("ws://localhost:4000"); // wss:// untuk HTTPS
ws.onmessage = (e) => console.log(e.data);
ws.onopen = () => ws.send("halo dari A");
```

Hasil percobaan dengan dua klien A dan B: A mengirim "halo dari A", lalu **keduanya** menerima
`siaran: halo dari A`.

WebSocket hanya mengirim teks atau byte. Format pesan (biasanya JSON dengan `type`), siapa menerima
apa, dan apa yang terjadi saat koneksi putus, semuanya kamu yang mengatur.

## 3. Socket.IO: fitur siap pakai

Socket.IO menambahkan hal yang hampir selalu dibutuhkan: nama event, room, konfirmasi (*ack*),
dan sambung ulang otomatis.

```js
const { Server } = require("socket.io");
const io = new Server(httpServer, { cors: { origin: "http://localhost:5173" } });

io.on("connection", (socket) => {
  socket.on("gabung", (ruang, nama) => {
    socket.join(ruang);
    socket.data = { ruang, nama };
    io.to(ruang).emit("info", `${nama} bergabung`);
  });

  socket.on("pesan", (teks, ack) => {
    if (typeof teks !== "string" || teks.length > 200) {
      return ack?.({ ok: false, pesan: "pesan tidak valid" });
    }
    io.to(socket.data.ruang).emit("pesan", { dari: socket.data.nama, teks });
    ack?.({ ok: true });
  });

  socket.on("disconnect", () => {
    io.to(socket.data.ruang).emit("info", `${socket.data.nama} keluar`);
  });
});
```

```js
// klien (socket.io-client)
const socket = io("http://localhost:4000");
socket.emit("gabung", "novel", "Sari");
const hasil = await socket.emitWithAck("pesan", "ada yang sudah baca Bumi Manusia?");
// hasil: { ok: true }
```

Hasil percobaan dengan tiga klien: Sari dan Dodi di ruang `novel`, Rina di ruang `komik`:

- Pesan Sari diterima Sari dan Dodi, **tidak** diterima Rina.
- Pesan 500 karakter ditolak dengan ack `{ ok: false, pesan: "pesan tidak valid" }`.
- Saat Dodi terputus, Sari menerima `[Dodi keluar]`.

Catatan: Socket.IO memakai protokolnya sendiri di atas WebSocket. Klien `new WebSocket(...)` biasa
tidak bisa langsung berbicara dengan server Socket.IO, dan sebaliknya. Pakai pasangan yang sama.

## 4. SSE: siaran satu arah dengan HTTP biasa

```js
app.get("/api/antrean", (req, res) => {
  res.set({ "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive" });
  res.flushHeaders();

  const id = setInterval(() => {
    res.write(`event: antrean\ndata: ${JSON.stringify({ posisi: hitungPosisi(req.user) })}\n\n`);
  }, 5000);

  req.on("close", () => clearInterval(id)); // bereskan saat klien pergi
});
```

```js
const es = new EventSource("/api/antrean");
es.addEventListener("antrean", (e) => tampilkan(JSON.parse(e.data).posisi));
```

Dalam percobaan, browser menerima `3 2 1` sesuai urutan yang dikirim server. SSE berjalan di atas
HTTP biasa, sehingga cookie, proxy, dan HTTPS bekerja seperti request lain, dan `EventSource` otomatis
mencoba menyambung ulang kalau koneksi putus.

## 5. Keamanan koneksi real-time

Koneksi WebSocket bukan pengecualian dari aturan keamanan:

- **Autentikasi saat menyambung**: periksa token atau cookie session di handshake (di Socket.IO,
  middleware `io.use((socket, next) => ...)` dengan `socket.handshake.auth`). Tolak sebelum koneksi
  dipakai.
- **Otorisasi setiap event**: "boleh bergabung ke room ini?" dan "boleh mengirim ke sini?" diperiksa
  di server, sama seperti endpoint REST.
- **Validasi setiap pesan**: tipe, panjang, isi. Pesan dari klien sama tidak dipercayanya dengan body
  request.
- **Batasi**: jumlah pesan per detik per koneksi, ukuran pesan, jumlah koneksi.
- **Cek origin**: batasi origin yang boleh menyambung (opsi `cors` di Socket.IO).
- **Escape saat menampilkan**: pesan chat ditampilkan dengan `{}` di React atau `{{ }}` di Vue, bukan
  sebagai HTML.

## 6. Saat aplikasi membesar

- **Koneksi putus itu normal** (sinyal hilang, laptop ditutup). Klien harus siap menyambung ulang dan
  mengambil data yang terlewat (misalnya pesan sejak id terakhir lewat REST).
- **Beberapa server**: room dan daftar koneksi disimpan di memori satu proses. Kalau ada dua server,
  pengguna di server A tidak menerima pesan dari server B. Socket.IO menyelesaikannya dengan
  *adapter* (misalnya Redis) yang meneruskan pesan antar server.
- **Simpan ke database dulu**, baru siarkan. Kalau server mati setelah menyiarkan tapi sebelum
  menyimpan, pesan hilang.

## Kesalahan umum

- Memakai WebSocket untuk data yang cukup dengan polling atau SSE.
- Koneksi tanpa autentikasi, atau hanya memeriksa login sekali tanpa otorisasi per room/event.
- Mempercayai data pesan tanpa validasi.
- Lupa membereskan interval atau listener saat koneksi ditutup.
- Menganggap koneksi tidak pernah putus.
- Menyimpan daftar online di memori satu server, lalu bingung saat ada dua server.

## Ringkasan

- HTTP: klien bertanya. WebSocket: dua arah. SSE: server menyiarkan satu arah.
- `ws` memberi koneksi mentah. Socket.IO menambah event, room, ack, dan sambung ulang.
- SSE memakai HTTP biasa dan cocok untuk notifikasi dan progres.
- Autentikasi saat menyambung, otorisasi dan validasi setiap pesan, dan batasi lalu lintas.
- Siapkan sambung ulang dan adapter bersama untuk lebih dari satu server.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [04-latihan-websocket](../../../materi-praktikum/04-latihan-websocket/TUGAS.md).
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [merancang sistem](../../06-system-design/01-merancang-sistem/teori.md).
