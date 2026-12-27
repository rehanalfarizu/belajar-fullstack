# Bab 12 · Keamanan perangkat IoT

**Setelah bab ini kamu bisa** memastikan data suhu benar dikirim perangkatmu, tidak
diubah di jalan, dan bukan rekaman pesan lama.

## Masalahnya

Server menerima `{"deviceId":"esp-1","celsius":25}`. Siapa pun di jaringan yang sama
bisa mengirim teks itu. Kalau suhu mengendalikan kipas atau alarm, data palsu punya
akibat nyata.

## Gambaran

```text
ESP32                                          server
kunci rahasia K                                kunci rahasia K (untuk esp-1)
isi + waktu + nonce ─► HMAC dengan K ─┐
                                      ▼
              isi + waktu + nonce + tanda tangan ─► hitung ulang HMAC
                                                    sama? masih baru? nonce belum dipakai?
```

Kuncinya tidak pernah dikirim. Yang dikirim hanya bukti bahwa pengirim memilikinya.

## Istilah

| Istilah | Arti sederhana |
|---|---|
| HMAC | Hash yang hanya bisa dibuat oleh pemegang kunci |
| Tanda tangan | Hasil HMAC yang dikirim bersama pesan |
| Nonce | Nilai yang hanya dipakai sekali |
| *Replay* | Mengirim ulang pesan sah yang direkam |
| TLS | Jalur terenkripsi, seperti pada HTTPS |

## Contoh lengkap

```js
import { createHmac } from "node:crypto";

const sign = (secret, text) => createHmac("sha256", secret).update(text).digest("hex").slice(0, 16);

console.log("Pesan asli  :", sign("kunci-latihan", "suhu=25"));
console.log("Isi diubah  :", sign("kunci-latihan", "suhu=99"));
console.log("Kunci salah :", sign("kunci-tebakan", "suhu=25"));
```

Hasilnya:

```text
Pesan asli  : 8a90fa3608f4b54c
Isi diubah  : 69df1742a6685c0e
Kunci salah : 8095742f1353d209
```

Mengubah isi atau memakai kunci lain menghasilkan tanda tangan yang sama sekali berbeda.

## Tiga pemeriksaan, tiga serangan

| Pemeriksaan | Serangan yang dicegah |
|---|---|
| Tanda tangan | Pesan palsu dan pesan yang diubah |
| Umur pesan | Rekaman lama yang dikirim ulang |
| Nonce | Rekaman baru yang dikirim ulang dalam beberapa detik |

Periksa tanda tangan **sebelum** mencatat nonce. Kalau tidak, penyerang bisa
menghabiskan nonce milik perangkat asli dengan pesan palsu.

## HMAC bukan pengganti TLS

HMAC membuktikan asal dan keutuhan, tetapi isinya masih bisa dibaca. TLS mengenkripsi
jalurnya. Untuk MQTT, pakai TLS bersama nama pengguna atau sertifikat per perangkat,
lalu batasi topiknya: `esp-1` hanya boleh menulis ke `rumah/esp-1/suhu`.

## Daftar periksa perangkat

- [ ] Setiap perangkat punya kunci berbeda. Satu yang dicuri tidak membuka yang lain.
- [ ] Kunci dan kata sandi Wi-Fi tidak masuk ke Git.
- [ ] Kata sandi bawaan Raspberry Pi sudah diganti. SSH memakai kunci.
- [ ] Broker MQTT menolak pengguna tanpa nama.
- [ ] Port rumah tidak dibuka langsung ke internet.
- [ ] Ada cara memperbarui program perangkat dan mencabut kuncinya.
- [ ] Alat yang berbahaya, misalnya pemanas, punya pengaman fisik yang tetap bekerja
      saat jaringan mati.

ESP32 perlu mengambil waktu dari server NTP supaya pemeriksaan umur pesan bekerja.

## Kesalahan yang sering terjadi

| Gejala | Penyebab |
|---|---|
| Pesan asli dianggap palsu | Urutan properti atau spasi teksnya berbeda di kedua pihak |
| Semua pesan kedaluwarsa | Jam ESP32 belum diatur |
| Daftar nonce terus membesar | Nonce yang lebih tua dari batas umur belum dihapus |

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
| 1. Ganti `"kunci-tebakan"` menjadi `"kunci-latihan"` | Apakah sama dengan pesan asli? |
| 2. Tambahkan spasi pada pesan asli: `"suhu = 25"` | Apakah tanda tangannya tetap? |

<details>
<summary>Hasil percobaan</summary>

1. Ya, sama persis. Isi dan kunci yang sama selalu memberi hasil sama. Karena itu waktu dan nonce perlu ikut ditandatangani.
2. Berubah. Kedua pihak harus menandatangani teks yang sama sampai ke spasinya.

</details>

Terakhir, buat satu percobaanmu sendiri dan catat apa yang kamu pelajari.

## Cek paham

Penyerang merekam satu pesan sah dan mengirimnya lagi dua detik kemudian. Tanda
tangannya benar. Pemeriksaan mana yang menolaknya?

<details>
<summary>Jawaban</summary>

Nonce. Umurnya masih baru dan tanda tangannya benar, tetapi nonce itu sudah pernah
dipakai.

</details>

Lanjut ke [latihan](latihan.md).
