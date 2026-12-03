# Soal Teori: Real-time

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Pilih cara

Pilih polling, SSE, atau WebSocket, dan beri alasan:

a. Halaman jadwal kuliah yang berubah beberapa kali per semester.
b. Progres unggah dan pemrosesan file laporan (0% sampai 100%).
c. Chat diskusi kelompok belajar.
d. Notifikasi "buku yang kamu tunggu sudah tersedia".

## Soal 2: Broadcast

Dengan `ws`, tulis handler yang mengirim pesan dari satu klien ke **semua klien lain**, tidak termasuk
pengirimnya.

## Soal 3: Room

Aplikasi diskusi punya ruang per mata kuliah. Mahasiswa kelas Basis Data menerima pesan dari kelas
Jaringan Komputer. Apa yang kemungkinan salah di server Socket.IO? Perbaiki.

## Soal 4: Keamanan

```js
io.on("connection", (socket) => {
  socket.on("gabung", (ruang) => socket.join(ruang));
  socket.on("pesan", (data) => io.to(data.ruang).emit("pesan", data));
});
```

Sebutkan empat masalah keamanan dan perbaikannya.

## Soal 5: XSS lewat chat

Pesan chat ditampilkan dengan `element.innerHTML += pesan.teks`. Apa yang bisa dilakukan penyerang?
Perbaiki.

## Soal 6: Koneksi putus

Pengguna di kereta kehilangan sinyal 2 menit. Setelah tersambung lagi, pesan yang dikirim selama itu
tidak muncul. Bagaimana desain yang lebih baik?

## Soal 7: Dua server

Aplikasi dijalankan di dua server di belakang load balancer. Pengguna di server A tidak menerima
pesan dari pengguna di server B, padahal berada di room yang sama. Kenapa? Apa solusinya?
