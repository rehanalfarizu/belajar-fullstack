# Latihan 01 · Menilai risiko

**Boleh dimulai setelah** paket `kondisi`.

## Bagian A: `riskLevel(likelihood, impact)`

Kedua masukan adalah bilangan bulat 1 sampai 3. Hitung skor = kemungkinan × dampak.

| Skor | Hasil |
|---|---|
| 6 atau lebih | `"tinggi"` |
| 3 sampai 5 | `"sedang"` |
| di bawah 3 | `"rendah"` |
| masukan bukan 1, 2, atau 3 | `"tidak sah"` |

| Panggilan | Hasil |
|---|---|
| `riskLevel(2, 3)` | `"tinggi"` |
| `riskLevel(1, 3)` | `"sedang"` |
| `riskLevel(1, 2)` | `"rendah"` |
| `riskLevel("3", 3)` | `"tidak sah"` |

## Bagian B: `mustValidate(source)`

Hanya `"konstanta"` yang menghasilkan `false`. Asal lain menghasilkan `true`, termasuk
asal yang belum pernah kamu dengar.

<details>
<summary>Petunjuk 1</summary>

Periksa masukan yang tidak sah lebih dulu. Setelah itu sisa kode boleh menganggap
angkanya benar.

</details>

<details>
<summary>Petunjuk 2</summary>

Untuk bagian B, jangan mendaftar semua asal yang berbahaya. Daftar itu tidak akan
pernah lengkap. Tulis satu-satunya asal yang boleh dipercaya.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/keamanan-arsitektur/01-ancaman.mjs`. Jalankan dari
folder utama repo.

```powershell
node labs/security/keamanan-arsitektur/lab.mjs uji 01
```

Kalau berkasnya belum ada, jalankan `node labs/security/keamanan-arsitektur/lab.mjs siapkan`.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menjelaskan kodemu baris demi
baris. Setelah itu, bandingkan dengan [jawaban acuan](acuan.mjs).

## Praktik nyata: peta ancaman

Buat `ancaman.md` di folder kerjamu untuk pemantau suhu.

1. Gambar alur datanya, lalu tandai batas kepercayaan.
2. Tulis tiga aset.
3. Tulis lima ancaman dengan enam pertanyaan STRIDE, lengkap dengan skornya.
4. Pilih satu yang paling tinggi dan tulis kendalinya.

**Selesai kalau** orang lain bisa membaca berkasmu dan tahu apa yang kamu kerjakan
lebih dulu beserta alasannya.
