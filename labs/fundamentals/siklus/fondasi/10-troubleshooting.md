# Panduan mencari kesalahan — Penilaian fondasi dan penerapan pada soal baru

Mencari kesalahan berarti menebak penyebab, lalu membuktikannya. Jangan mengubah
banyak hal sekaligus, karena kamu tidak akan tahu perubahan mana yang berhasil.

## Langkah

1. Jalankan `npm run belajar -- uji fondasi debugging`. Catat satu kasus yang gagal.
   `expected` adalah hasil yang diharapkan dan `actual` adalah hasil dari kodemu.
2. Tulis dua dugaan penyebabnya.
3. Lihat nilainya saat program berjalan. Pilih salah satu cara:
   - **Paling mudah:** tambahkan `console.log(namaVariabel)` di baris yang dicurigai.
   - **Dengan VS Code:** klik di kiri nomor baris sampai muncul titik merah. Buka
     **Run and Debug**, pilih **Akademi: jalankan berkas JavaScript aktif**, lalu
     tekan **F5**. Program berhenti di titik itu dan nilai variabelnya tampil di kiri.
4. Khusus materi ini: jalankan kasus nilai batas, periksa kondisi di breakpoint, dan tambahkan uji untuk mencegah kekeliruan yang sama.
5. Perbaiki satu penyebab, lalu jalankan uji yang sama.

## Pesan yang sering muncul

| Pesan | Artinya | Yang dilakukan |
|---|---|---|
| `Bagian ini masih perlu kamu implementasikan` | Baris `throw` masih ada atau `TODO` belum diisi | Isi kodenya, lalu hapus baris `throw` |
| `Siapkan berkas kerja` | Berkas latihan belum dibuat | Jalankan `npm run belajar -- praktik fondasi` |
| `Cannot find module` atau `Missing script` | Terminal berada di folder yang salah | Pindah ke folder utama repo dengan `cd` |
| `Pertahankan data masukan` | Kodemu mengubah array atau objek asal | Kumpulkan hasil di array baru |
| Hasil berbeda | Aturannya belum tepat | Bandingkan nilai dan tipenya, mulai dari kasus gagal yang pertama |
