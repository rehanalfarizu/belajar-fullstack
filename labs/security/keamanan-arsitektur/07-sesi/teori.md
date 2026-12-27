# Bab 07 · Sesi masuk dan pembatasan percobaan

**Setelah bab ini kamu bisa** mengingat pengguna yang sudah masuk dengan aman dan
memperlambat orang yang menebak kata sandi.

## Masalahnya

HTTP tidak mengingat permintaan sebelumnya. Server perlu tanda pengenal supaya pengguna
tidak mengetik kata sandi di setiap halaman. Siapa pun yang memegang tanda itu dianggap
sebagai pengguna tersebut.

## Gambaran

```text
masuk berhasil ─► server membuat token acak ─► cookie di browser
                          │
                          ▼
                  simpanan sesi: token → pengguna, waktu habis

permintaan berikutnya ─► cookie ─► cari token ─► masih berlaku? ─► pengguna dikenal
```

Seperti tiket parkir: nomornya acak, ada batas waktu, dan bisa dibatalkan.

## Istilah

| Istilah | Arti sederhana |
|---|---|
| Sesi | Masa ketika server mengenali pengguna |
| Token | Teks acak panjang sebagai tanda pengenal |
| Autentikasi | Memastikan **siapa** kamu |
| *Rate limit* | Batas jumlah percobaan dalam waktu tertentu |

## Contoh lengkap

```js
// Jam buatan: waktunya kita atur sendiri, jadi tidak perlu menunggu.
let time = 0;
const now = () => time;

const ticket = { owner: "Nina", expiresAt: now() + 1000 };
const isValid = () => now() < ticket.expiresAt;

console.log("Awal      :", isValid());
time = 999;
console.log("999 ms    :", isValid());
time = 1000;
console.log("1000 ms   :", isValid());
```

Hasilnya:

```text
Awal      : true
999 ms    : true
1000 ms   : false
```

Fungsi `now` diberikan dari luar, seperti di bab 02. Kita bisa menguji masa berlaku satu
jam tanpa menunggu satu jam.

## Syarat token dan cookie

| Pengaturan | Gunanya |
|---|---|
| 32 byte dari `randomBytes` | Tidak bisa ditebak. `Math.random` dan nomor urut bisa |
| `HttpOnly` | JavaScript di halaman tidak bisa membaca cookie |
| `Secure` | Cookie hanya dikirim lewat HTTPS |
| `SameSite=Lax` | Mengurangi pengiriman cookie dari situs lain |
| Waktu habis | Token yang dicuri tidak berlaku selamanya |

Buat token **baru** setelah login berhasil. Hapus sesi di server saat keluar. Menghapus
cookie saja tidak membatalkan token yang sudah disalin orang.

**JWT** adalah token yang memuat data dan tanda tangan, sehingga server tidak perlu
menyimpan sesi. Akibatnya, JWT sulit dibatalkan sebelum waktunya habis. Untuk satu
aplikasi web biasa, sesi di server lebih sederhana.

## Membatasi percobaan masuk

Hitung kegagalan per nama akun, dan di aplikasi sungguhan juga per alamat jaringan.
Batas per akun punya kekurangan: orang iseng bisa sengaja membuat akunmu terblokir.
Karena itu blokirnya sementara.

Jawab "Nama atau kata sandi salah" untuk kedua kesalahan. Jangan memberi tahu nama mana
yang terdaftar.

## Kesalahan yang sering terjadi

| Gejala | Penyebab |
|---|---|
| Sesi masih berlaku setelah keluar | Hanya cookie yang dihapus |
| Semua orang keluar saat server dimulai ulang | Sesi disimpan di memori. Pakai database untuk aplikasi sungguhan |
| Blokir tidak pernah selesai | Waktu mulai diperbarui di setiap kegagalan |

## Coba utak-atik

Buat berkas `progress/workspace/praktik/coba.mjs` dan salin [contoh](contoh.mjs) di atas
ke dalamnya. Jalankan dari folder utama repo:

```powershell
node progress/workspace/praktik/coba.mjs
```

Ubah **satu baris percobaan** setiap kali. Tulis tebakanmu, jalankan, lalu kembalikan
kodenya sebelum mencoba yang berikutnya.

| Percobaan | Tebak dulu |
|---|---|
| 1. Ganti `<` menjadi `<=` | Baris mana yang berubah? |
| 2. Tambahkan `ticket.expiresAt = now() + 1000;` setelah `time = 1000;` | Apa artinya bagi pengguna? |

<details>
<summary>Hasil percobaan</summary>

1. Hanya baris 1000 ms, dari `false` menjadi `true`.
2. Tiketnya diperpanjang. Aplikasi yang memperpanjang di setiap permintaan tetap memerlukan batas akhir, supaya token curian tidak hidup selamanya.

</details>

Terakhir, buat satu percobaanmu sendiri dan catat apa yang kamu pelajari.

## Cek paham

Apa perbedaan `now() < expiresAt` dan `now() <= expiresAt`?

<details>
<summary>Jawaban</summary>

Berbeda hanya tepat pada saat waktunya habis. Dengan `<`, sesi sudah berakhir di
milidetik itu. Ini nilai batas yang sama seperti di paket `kondisi`.

</details>

Lanjut ke [latihan](latihan.md).
