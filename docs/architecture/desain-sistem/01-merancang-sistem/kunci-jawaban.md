# Kunci Jawaban: Merancang Sistem

Angka perkiraan di teori dan di soal 2 dihitung ulang dengan Python. Jawaban desain adalah contoh;
yang dinilai adalah alasan dan trade-off-nya.

---

## Soal 1

Fungsional (contoh): melihat daftar seminar, mendaftar, membatalkan, menerima tiket, panitia melihat
daftar peserta dan melakukan check-in.

Non-fungsional (contoh): tahan lonjakan saat pendaftaran dibuka, kursi tidak boleh terjual melebihi
kapasitas, halaman tetap responsif, data pribadi peserta dilindungi.

Pertanyaan: berapa kapasitas dan perkiraan peminat? Apakah ada pembayaran? Apakah satu orang boleh
mendaftar lebih dari satu kali? Kapan pendaftaran dibuka?

## Soal 2

a. 15.000 × 4 = 60.000 request dalam 300 detik, sekitar **200 request per detik**.
b. Lebih ke **kebenaran data**. 200 request per detik masih bisa ditangani satu server yang wajar
   dengan query yang efisien (dan bisa dibantu cache untuk halaman detail). Masalah yang lebih sulit
   adalah memastikan kursi ke-2.001 tidak terjual saat ribuan request mendaftar bersamaan, dan setiap
   mahasiswa hanya terdaftar sekali.

## Soal 3

Contoh:

1. **Update bersyarat dan atomik**:
   `UPDATE seminar SET terisi = terisi + 1 WHERE id = $1 AND terisi < kapasitas`. Kalau baris yang
   berubah 0, kursi sudah habis. Database memastikan pengecekan dan penambahan terjadi sekaligus.
2. **Transaksi dengan kunci baris**: `SELECT ... FOR UPDATE` lalu cek dan tambah dalam satu
   transaksi.

Dalam percobaan dengan PostgreSQL 16 (100 request bersamaan, kapasitas 20), cara 1 menerima tepat
20, sedangkan cara naif "baca dulu, cek di aplikasi, lalu tambah" menerima 100.

Ditambah constraint `UNIQUE (seminar_id, mahasiswa_id)` supaya satu mahasiswa tidak terdaftar dua
kali.

## Soal 4

a. Queue + worker (pengguna tidak menunggu PDF dan email selesai).
b. Object storage.
c. Cache (dan CDN kalau halamannya statis).
d. Beberapa server di belakang load balancer (server harus stateless).

## Soal 5

1. File unggahan ada di disk server A saja. Request yang dilayani server B tidak menemukan file itu.
   Perbaikan: simpan di object storage bersama.
2. Session di file lokal server A, sehingga pengguna yang diarahkan ke server B dianggap belum login.
   Perbaikan: simpan session di database atau Redis (atau pakai token yang bisa diperiksa server mana
   pun).

## Soal 6

**Tidak aman.** Nilai cache bisa basi sampai 60 detik. Dalam satu menit, ratusan kursi bisa sudah
terisi. Cache boleh untuk **menampilkan** perkiraan sisa kursi. Keputusan menerima pendaftaran harus
memakai pemeriksaan atomik langsung di database (soal 3).

## Soal 7

Untuk aplikasi seukuran ini, 6 microservices menambah banyak biaya tanpa manfaat yang jelas: setiap
layanan butuh deploy, pemantauan, dan komunikasi jaringan sendiri. Transaksi yang menyentuh beberapa
layanan (misalnya kursi dan pembayaran) jauh lebih sulit dibuat benar. Debugging juga lebih rumit.

Monolit yang modulnya terpisah rapi lebih cepat dibuat, lebih mudah diuji, dan cukup untuk beban ini.
Microservices masuk akal kalau tim sudah besar dan bagian-bagian sistem benar-benar perlu
di-deploy atau di-skala secara terpisah. Kalau saat itu tiba, modul yang rapi lebih mudah dipisah.
