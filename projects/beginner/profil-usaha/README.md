# Proyek mandiri — Profil kedai buku

Sebuah kedai buku bekas ingin halaman yang dapat digunakan di ponsel
untuk menemukan lokasi, memeriksa jam layanan, dan menghubungi petugas.
Gunakan data tiruan untuk profil dan kontak. [Kode awal](starter/index.html)
menyediakan kerangka halaman, lembar gaya, dan satu fungsi kosong.
Simpan salinan folder `starter` di ruang kerja pribadi sebelum menulis kode.

## Pencapaian dan penerimaan

| Tahap | Kerjakan sendiri | Bukti yang diperiksa |
|---|---|---|
| 1 · Struktur | Susun profil, jam layanan, lokasi, dan cara menghubungi | Urutan heading masuk akal. Semua tautan memiliki tujuan dan bisa dicapai dengan Tab. |
| 2 · Tampilan | Atur spasi dan tata letak sempit serta lebar | Tidak ada gulir mendatar pada lebar 320 piksel. Fokus bisa terlihat. |
| 3 · Perilaku | Buat pemeriksaan jam layanan pada fungsi `visitStatus` dan sambungkan ke halaman | Status berubah berdasarkan masukan. Pesan galat tidak menyertakan data pribadi. |
| 4 · Tinjauan | Minta peninjauan satu tahap. Rapikan struktur, jalankan ulang uji, dan rekam demo | Uji otomatis, catatan keputusan, dan hasil pemeriksaan dengan papan ketik dapat diulang. |

Gunakan HTML, CSS, dan JavaScript tanpa framework untuk latihan ini.
Letakkan aturan jam pada fungsi yang dapat diuji terpisah dari DOM,
yaitu representasi halaman yang dapat diubah JavaScript.
Jam buka mulai menit 540 dan berakhir sebelum 1020. Kembalikan
`buka` ketika layanan berjalan, `tutup` di luar jam, dan
`tidak-valid` untuk nilai selain bilangan bulat 0–1439.
Contoh 539 menghasilkan `tutup`, 540 menghasilkan `buka`, dan
`"540"` menghasilkan `tidak-valid`.

Dari folder salinan, jalankan `node --test visit.test.mjs`. Buka
`index.html` di peramban saat memeriksa struktur atau sajikan folder
melalui server lokal dari [kelas HTML](../../../lessons/05-frontend/html/README.md)
ketika sudah menautkan modul JavaScript. Simpan uji untuk tepat waktu buka,
tepat waktu tutup, dan masukan salah. Tunjukkan satu keputusan desain dan
alasannya saat meminta tinjauan.
