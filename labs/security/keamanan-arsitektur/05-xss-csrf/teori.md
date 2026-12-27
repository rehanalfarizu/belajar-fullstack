# Bab 05 · Menampilkan data dan memeriksa asal permintaan

**Setelah bab ini kamu bisa** mencegah tulisan pengguna dijalankan sebagai kode, dan
menolak perubahan data yang datang dari situs lain.

## Masalahnya

Ada dua serangan berbeda yang sering tertukar:

| | XSS | CSRF |
|---|---|---|
| Kepanjangan | *Cross-Site Scripting* | *Cross-Site Request Forgery* |
| Yang terjadi | Kode penyerang berjalan **di halamanmu** | Situs lain menyuruh browser korban mengirim permintaan **ke servermu** |
| Penyebab | Data ditampilkan sebagai HTML | Browser menyertakan cookie secara otomatis |
| Kendali utama | Ubah karakter khusus saat menampilkan | Periksa asal permintaan |

## Gambaran

```text
XSS    komentar "<script>..." ─► disimpan ─► halaman menampilkan mentah ─► kode berjalan

CSRF   korban sudah masuk ke aplikasimu
       korban membuka situs lain ─► situs itu mengirim POST ke aplikasimu
                                    browser ikut mengirim cookie korban
```

## Contoh lengkap

```js
const comment = "<b>halo</b>";

console.log("Mentah :", `<p>${comment}</p>`);

const safe = comment.replaceAll("<", "&lt;").replaceAll(">", "&gt;");
console.log("Diubah :", `<p>${safe}</p>`);
```

Hasilnya:

```text
Mentah : <p><b>halo</b></p>
Diubah : <p>&lt;b&gt;halo&lt;/b&gt;</p>
```

Browser membaca `&lt;` sebagai "tampilkan tanda kurang dari". Pengguna tetap melihat
`<b>halo</b>`, tetapi browser tidak menganggapnya tag.

Contoh ini baru mengganti dua karakter. Di dalam atribut seperti `title="..."`, tanda
kutip juga harus diganti. Karena itu latihanmu mengganti lima karakter.

## Kapan mengubah karakter

Ubah **saat menampilkan**, bukan saat menyimpan. Data yang sama bisa dipakai untuk HTML,
CSV, atau aplikasi ponsel, dan setiap tujuan punya aturan berbeda.

React mengubah teks di JSX secara otomatis. Celahnya kembali terbuka kalau kamu memakai
`dangerouslySetInnerHTML`, atau `innerHTML` di JavaScript biasa. Untuk teks, pakai
`textContent`.

## Memeriksa asal permintaan

Browser mengirim header `Origin` pada permintaan yang mengubah data. Bandingkan **sama
persis** dengan alamat aplikasimu. Header yang kosong atau berisi `null` bukan bukti
bahwa permintaannya aman.

| Lapisan | Tugasnya |
|---|---|
| `Origin` sama persis, atau token CSRF | Kendali utama |
| Cookie `SameSite=Lax` atau `Strict` | Lapisan tambahan |
| `GET` tidak pernah mengubah data | Syarat supaya dua lapisan di atas bekerja |
| *Content Security Policy* | Membatasi kode yang boleh berjalan kalau ada XSS yang lolos |

Program seperti ESP32 tidak mengirim `Origin` dan tidak memakai cookie. Untuk
perangkat, pakai tanda tangan di bab 12.

## Kesalahan yang sering terjadi

| Gejala | Penyebab |
|---|---|
| `http://aplikasi.test.penyerang.test` diterima | Memakai `startsWith` atau `includes` |
| Muncul `&amp;lt;` di layar | Karakter diubah dua kali |
| Merasa aman karena memakai CORS | CORS mengatur siapa yang boleh membaca jawaban, bukan pengganti pemeriksaan asal |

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
| 1. Ganti `replaceAll("<", ...)` menjadi `replace("<", ...)` | Berapa tanda `<` yang berubah? |
| 2. Tambahkan `.replaceAll("&", "&amp;")` di akhir | Apa yang terjadi pada `&lt;`? |
| 3. Ganti komentar menjadi `"suhu < 30"` | Apakah pengguna tetap bisa menulis tanda kurang dari? |

<details>
<summary>Hasil percobaan</summary>

1. Hanya yang pertama. Tag penutup masih utuh.
2. Menjadi `&amp;lt;`, sehingga layar menampilkan `&lt;`. Tanda `&` harus diganti paling awal atau semuanya sekaligus.
3. Bisa. Datanya tidak dihapus, hanya ditampilkan dengan aman.

</details>

Terakhir, buat satu percobaanmu sendiri dan catat apa yang kamu pelajari.

## Cek paham

Mengapa XSS dianggap lebih berbahaya daripada CSRF?

<details>
<summary>Jawaban</summary>

Kode XSS berjalan di halamanmu sendiri, jadi `Origin`-nya sah. Kode itu bisa membaca isi
halaman dan mengirim permintaan yang lolos dari pemeriksaan CSRF.

</details>

Lanjut ke [latihan](latihan.md).
