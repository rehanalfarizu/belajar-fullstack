// ============================================================
// SOAL 07 — STREAMS
// ============================================================
// Soal: soal/07-streams.md
import fs from "node:fs";
import { createGzip } from "node:zlib";

// ============================================================
// TODO(human) 1: Readable stream, baca file per potongan (chunk)
// ============================================================
// Baca file ini sendiri (import.meta.filename) dengan fs.createReadStream.
// Cetak ukuran setiap chunk, cetak "Selesai membaca file" di akhir,
// dan tangani error stream dengan pesan yang jelas.
// Petunjuk: stream punya event "data", "end", dan "error".
// Selesai kalau: ada minimal satu baris ukuran chunk dan satu baris "Selesai".
// Coba rusak: ganti sumbernya ke file yang tidak ada, pastikan pesan error tampil.


// ============================================================
// TODO(human) 2: Pipe, salin file
// ============================================================
// Salin source.txt ke dest.txt memakai stream dan pipe (bukan readFileSync).
// Buat source.txt sendiri dulu. Cetak "File berhasil disalin!" saat selesai.
// Petunjuk: event mana di writable stream yang menandakan semua data sudah tertulis?
// Selesai kalau: `cmp source.txt dest.txt && echo SAMA` mencetak SAMA.


// ============================================================
// TODO(human) 3: Kompresi gzip dengan pipe
// ============================================================
// Kompres file teks besar (1 MB atau lebih) jadi .gz memakai createGzip()
// (sudah di-import di atas) lewat rantai pipe.
// Selesai kalau: `gunzip -c large-file.txt.gz | cmp - large-file.txt && echo SAMA`
// mencetak SAMA, dan ukuran .gz lebih kecil dari aslinya.


// ============================================================
// TODO(human) 4: Menghitung kata dengan stream
// ============================================================
// Hitung jumlah kata, karakter, dan baris sebuah file memakai stream
// (jangan baca seluruh file sekaligus). Cetak hasilnya di event "end".
// Jebakan: data datang per chunk, dan satu kata bisa terpotong di batas chunk.
// Pikirkan bagaimana kamu menghadapinya, tulis di komentar.
// Selesai kalau: hasilnya cocok dengan `wc -w -m -l namafile` di terminal
// (angka kata boleh selisih kecil kalau kamu bisa menjelaskan kenapa).


// ============================================================
// TODO(human) 5: Transform stream (huruf besar), bonus
// ============================================================
// Buat Transform stream (import { Transform } from "node:stream") yang mengubah teks jadi huruf besar,
// lalu hubungkan process.stdin -> transform -> process.stdout.
// Selesai kalau: mengetik "halo" lalu Enter mencetak "HALO".


// ============================================================
// Backpressure: baca dan jelaskan (bonus)
// ============================================================
// Cari tahu di dokumentasi stream: apa itu backpressure, dan apa yang
// dikembalikan write() saat buffer penuh? Tulis jawabanmu di sini:

console.log("Kerjakan TODO(human) di atas, lalu jalankan: node 07-streams.mjs");
