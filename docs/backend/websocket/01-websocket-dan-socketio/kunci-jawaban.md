# Kunci Jawaban: Real-time

Broadcast dengan `ws`, room dan ack Socket.IO, kabar keluar saat disconnect, dan SSE di browser sudah
dicoba dengan Node 22, `ws` 8, Socket.IO 4, dan Chromium.

---

## Soal 1

a. **Polling** (atau cukup muat ulang halaman). Perubahannya sangat jarang.
b. **SSE**. Server mengirim progres satu arah.
c. **WebSocket / Socket.IO**. Dua arah, butuh cepat.
d. **SSE** (atau polling berkala kalau tidak harus seketika). Satu arah dari server.

## Soal 2

```js
wss.on("connection", (socket) => {
  socket.on("message", (data) => {
    for (const klien of wss.clients) {
      if (klien !== socket && klien.readyState === WebSocket.OPEN) {
        klien.send(data.toString());
      }
    }
  });
});
```

(Di Socket.IO: `socket.broadcast.emit(...)`, atau `socket.to(ruang).emit(...)` untuk satu room tanpa
pengirim.)

## Soal 3

Kemungkinan server memakai `io.emit(...)`, yang mengirim ke **semua** koneksi, atau semua mahasiswa
digabungkan ke room yang sama. Perbaikan: gabungkan ke room sesuai mata kuliah, dan kirim hanya ke
room itu.

```js
socket.on("gabung", (kodeMatkul) => {
  socket.join(`matkul:${kodeMatkul}`);
  socket.data.ruang = `matkul:${kodeMatkul}`;
});
socket.on("pesan", (teks) => io.to(socket.data.ruang).emit("pesan", { teks }));
```

Dalam percobaan, Rina di room `komik` tidak menerima pesan dari room `novel`.

## Soal 4

1. **Tidak ada autentikasi**: siapa pun bisa menyambung. Periksa token/session di handshake dengan
   `io.use(...)` dan tolak yang tidak sah.
2. **Tidak ada otorisasi room**: siapa pun bisa `join` room apa pun, termasuk room privat. Periksa
   di server apakah pengguna boleh masuk room tersebut.
3. **Room tujuan diambil dari data klien** (`data.ruang`): pengguna bisa mengirim ke room yang tidak
   diikutinya. Pakai room yang disimpan server di `socket.data`, dan periksa keanggotaannya.
4. **Pesan diteruskan apa adanya tanpa validasi**: bisa berisi data raksasa atau field palsu
   (misalnya nama pengirim orang lain). Validasi tipe dan panjang, dan isi nama pengirim dari data
   login di server.

Tambahan: batasi jumlah pesan per detik, dan atur `cors.origin`.

## Soal 5

Penyerang mengirim `<img src=x onerror="...">`, dan kodenya dijalankan di browser semua peserta chat
(XSS), misalnya untuk mencuri data atau mengirim pesan atas nama korban.

```js
const li = document.createElement("li");
li.textContent = pesan.teks;
daftar.append(li);
```

(Di React/Vue, tampilkan dengan `{}` atau `{{ }}`.)

## Soal 6

Koneksi putus adalah hal biasa. Desain yang lebih baik:

1. Server **menyimpan** setiap pesan ke database dengan id berurutan atau waktu.
2. Klien mengingat id pesan terakhir yang diterima.
3. Saat tersambung ulang, klien mengambil pesan yang terlewat lewat REST
   (`GET /api/ruang/12/pesan?setelah=4521`), lalu kembali mendengarkan.

## Soal 7

Room dan daftar koneksi Socket.IO disimpan di memori **masing-masing** server. `io.to(ruang).emit`
di server B hanya mengirim ke koneksi yang ada di server B. Solusinya adapter bersama, misalnya
Redis adapter, yang meneruskan siaran ke semua server. Load balancer juga perlu *sticky session*
kalau klien memakai transport polling.
