# Bab 09 · Konfigurasi, log, dan pesan galat

**Setelah bab ini kamu bisa** menjaga rahasia di luar kode, mencatat kejadian penting,
dan memberi pesan galat yang tidak membocorkan isi server.

## Masalahnya

Tiga kebocoran ini sering terjadi tanpa ada yang menyerang:

- Kunci database ikut terkirim ke GitHub.
- Log menyimpan kata sandi pengguna.
- Halaman galat menampilkan nama tabel dan letak berkas.

## Gambaran

```text
                  ┌─► pengguna : pesan umum + kode kejadian
galat di server ──┤
                  └─► log      : rincian + kode kejadian yang sama, tanpa rahasia
```

Pengguna menyebutkan kodenya, lalu kamu mencari rinciannya di log.

## Istilah

| Istilah | Arti sederhana |
|---|---|
| Variabel lingkungan | Pengaturan yang diberikan saat program dijalankan |
| Rahasia | Kata sandi, token, dan kunci |
| Log | Catatan kejadian untuk pengelola |
| Gagal lebih awal | Program menolak berjalan kalau pengaturannya salah |
| Rantai pasok | Semua paket buatan orang lain yang ikut di aplikasimu |

## Contoh lengkap

```js
const login = { user: "nina", password: "kuda-biru-7" };

console.log("Buruk:", JSON.stringify(login));

const { password, ...safe } = login;
console.log("Aman :", JSON.stringify(safe));

try {
  JSON.parse("{rusak");
} catch (error) {
  console.log("Untuk log     :", error.name);
  console.log("Untuk pengguna: Data tidak bisa dibaca. Kode: r-17");
}
```

Hasilnya:

```text
Buruk: {"user":"nina","password":"kuda-biru-7"}
Aman : {"user":"nina"}
Untuk log     : SyntaxError
Untuk pengguna: Data tidak bisa dibaca. Kode: r-17
```

## Mengelola rahasia

1. Simpan di `.env`, dan pastikan `.env` ada di `.gitignore`.
2. Kirim `.env.example` yang berisi nama pengaturan dengan nilai palsu.
3. Periksa saat program mulai. Rahasia yang kosong lebih baik menghentikan program
   daripada membuatnya berjalan tanpa perlindungan.
4. Rahasia yang pernah masuk ke Git harus **diganti**. Menghapusnya di commit baru tidak
   cukup karena riwayatnya masih ada.

Node.js bisa membaca berkas itu tanpa paket tambahan: `node --env-file=.env app.mjs`.

## Yang perlu dicatat

| Catat | Jangan dicatat |
|---|---|
| Login gagal, akses ditolak, perubahan hak | Kata sandi dan token |
| Waktu, ID pengguna, kode kejadian | Isi cookie dan header `Authorization` |
| Galat server beserta rinciannya | Data pribadi yang tidak diperlukan |

Log yang tidak pernah dibaca tidak menolong. Tentukan satu tanda bahaya, misalnya
"lebih dari 20 login gagal dalam 5 menit", dan siapa yang diberi tahu.

## Paket dari luar

OWASP Top 10 tahun 2025 menempatkan masalah rantai pasok di urutan ketiga.

- Pasang dengan `npm ci` di server, supaya versinya sama dengan `package-lock.json`.
- Jalankan `npm audit` dan baca hasilnya sebelum memperbarui.
- Sebelum menambah paket, tanyakan apakah Node.js sudah punya fitur itu.

## Kesalahan yang sering terjadi

| Gejala | Penyebab |
|---|---|
| `PORT` bernilai `"3000"`, bukan `3000` | Variabel lingkungan selalu berupa teks |
| Rahasia tampil di pesan galat | Nilainya ikut ditulis. Sebutkan namanya saja |
| Kunci ditemukan di kode React | Semua kode browser bisa dibaca pengguna |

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
| 1. Tulis `Password` dengan huruf besar di objek `login` | Apakah masih tersembunyi? |
| 2. Ganti `error.name` menjadi `error.message` | Rincian apa yang bertambah? |

<details>
<summary>Hasil percobaan</summary>

1. Tidak. Nama properti membedakan huruf besar dan kecil. Karena itu latihanmu mengabaikan perbedaan itu.
2. Letak kesalahan dan potongan datanya ikut tampil. Berguna di log, tetapi tidak untuk pengguna.

</details>

Terakhir, buat satu percobaanmu sendiri dan catat apa yang kamu pelajari.

## Cek paham

Mengapa pengguna diberi kode kejadian, bukan rincian galatnya?

<details>
<summary>Jawaban</summary>

Rincian seperti nama tabel membantu penyerang dan tidak membantu pengguna. Kode
kejadian cukup untuk menghubungkan laporan pengguna dengan catatan di log.

</details>

Lanjut ke [latihan](latihan.md).
