# Bab 08 · Siapa boleh melakukan apa

**Setelah bab ini kamu bisa** menulis aturan hak akses dan membuktikan bahwa orang lain
tidak bisa membuka data yang bukan miliknya.

## Masalahnya

Nina membuka `/surat/1`, miliknya sendiri. Nina lalu mengganti angka di alamat menjadi
`/surat/2`. Kalau server hanya memeriksa "sudah masuk", surat Eka terbuka.

Kelemahan ini disebut **IDOR** (*Insecure Direct Object Reference*). Kelompoknya,
*Broken Access Control*, berada di urutan pertama OWASP Top 10 tahun 2025.

## Gambaran

```text
permintaan ─► siapa kamu? ─► datanya ada? ─► kamu boleh? ─► jawab
                  │ tidak         │ tidak         │ tidak
                  ▼               ▼               ▼
                 401             404          404 atau 403
```

## Istilah

| Istilah | Arti sederhana |
|---|---|
| Autentikasi | Siapa kamu |
| Otorisasi | Apa yang boleh kamu lakukan |
| Peran (*role*) | Kelompok hak, misalnya admin |
| Kepemilikan | Hak karena datanya milikmu |
| Tolak secara bawaan | Yang tidak tertulis di aturan berarti tidak boleh |
| Hak paling sedikit | Setiap akun hanya mendapat hak yang dibutuhkan |

## Contoh lengkap

```js
const letters = [
  { id: 1, owner: "Nina", text: "Surat Nina" },
  { id: 2, owner: "Eka", text: "Surat Eka" },
];

// Hanya memeriksa "sudah masuk", tidak memeriksa pemiliknya.
function readUnsafe(user, id) {
  if (!user) return "401";
  return letters.find((letter) => letter.id === id)?.text ?? "404";
}

function readSafe(user, id) {
  if (!user) return "401";
  const letter = letters.find((item) => item.id === id && item.owner === user);
  return letter?.text ?? "404";
}

console.log("Rentan:", readUnsafe("Nina", 2));
console.log("Aman  :", readSafe("Nina", 2));
console.log("Aman  :", readSafe("Nina", 1));
```

Hasilnya:

```text
Rentan: Surat Eka
Aman  : 404
Aman  : Surat Nina
```

Versi aman mencari surat dengan nomor **dan** pemilik sekaligus. Di SQL bentuknya
`WHERE id = ? AND owner_id = ?`.

## 401, 403, atau 404

| Status | Artinya |
|---|---|
| 401 | Kamu belum masuk |
| 403 | Kamu dikenal, tetapi tidak boleh |
| 404 | Tidak ada, atau kami tidak mau memberi tahu bahwa datanya ada |

Untuk data pribadi, 404 sering lebih baik. Jawaban 403 memberi tahu bahwa nomor itu
memang ada.

## Tempat meletakkan aturan

Menyembunyikan tombol "Hapus" di layar hanya membuat tampilan rapi. Aturannya harus ada
di server, di satu tempat yang dilewati semua jalan masuk. Ini alasan keamanan untuk
memakai lapisan layanan dari bab 02.

## Kesalahan yang sering terjadi

| Gejala | Penyebab |
|---|---|
| Fitur baru otomatis terbuka untuk semua | Aturan menulis siapa yang dilarang, bukan siapa yang boleh |
| `role` diambil dari isi permintaan | Pengirim bisa menulis `"admin"`. Ambil dari sesi |
| Mengandalkan ID acak supaya sulit ditebak | ID bisa bocor lewat tautan atau log. Pemeriksaan tetap wajib |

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
| 1. Pada `readSafe`, ganti `&&` menjadi `\|\|` | Apakah surat Eka terbuka? |
| 2. Panggil `readUnsafe(null, 2)` | Apakah pemeriksaannya sama sekali tidak ada? |

<details>
<summary>Hasil percobaan</summary>

1. Tidak, tetapi hasilnya salah: permintaan surat 2 memberi surat Nina. Pencarian berhenti pada baris pertama yang cocok salah satu.
2. Ada, dan hasilnya 401. Celahnya hanya untuk orang yang sudah masuk, sehingga mudah terlewat saat pengujian.

</details>

Terakhir, buat satu percobaanmu sendiri dan catat apa yang kamu pelajari.

## Cek paham

Mengapa aksi yang tidak dikenal ditolak, bahkan untuk admin?

<details>
<summary>Jawaban</summary>

Aksi yang tidak dikenal biasanya salah ketik atau fitur yang belum dipikirkan. Kalau
ditolak, kamu segera tahu dan menulis aturannya. Kalau diizinkan, celahnya tidak
terlihat.

</details>

Lanjut ke [latihan](latihan.md).
