# Mencari kesalahan — stok berdasarkan judul

Buku A ada di katalog dengan stok 0, tetapi program menganggapnya tidak ditemukan.

## Yang diterima dan dihasilkan

| Masukan | Arti |
|---|---|
| `books` | array buku berbentuk `{ title, stock }` |
| `title` | judul yang dicari |

**Hasil:** jumlah stok, atau `null`, diserahkan dengan `return`.

## Aturan

- Kalau buku ditemukan, kembalikan stoknya, termasuk 0.
- Kembalikan `null` hanya kalau judulnya tidak ada.

## Contoh

| Panggilan | Hasil |
|---|---|
| `solve([{ title: "A", stock: 0 }], "A")` | `0` |
| `solve([{ title: "B", stock: 4 }], "B")` | `4` |
| `solve([], "A")` | `null` |

## Langkah

1. Jalankan uji **sebelum** mengubah kode. Catat satu kasus yang gagal: hasil yang diharapkan dan hasil yang didapat.
2. Tulis dua dugaan penyebabnya.
3. Uji satu dugaan setiap kali, misalnya dengan menampilkan nilai memakai `console.log`.
4. Perbaiki satu hal, lalu jalankan uji lagi.
5. Buntu? Ikuti [panduan mencari kesalahan](../10-troubleshooting.md).

<details>
<summary>Petunjuk 1</summary>

Pencariannya sudah benar. Apa yang terjadi setelah buku ditemukan dan stoknya 0?

</details>

<details>
<summary>Petunjuk 2</summary>

Lihat tabel "Nol tidak sama dengan tidak ada" di teori.

</details>

## Memeriksa hasil

Kerjakan di `progress/workspace/praktik/koleksi/debugging.mjs`. Jalankan dari folder utama repo.

```bash
node progress/workspace/praktik/koleksi/debugging.mjs
npm run belajar -- uji koleksi debugging
```

Perintah pertama mencoba satu contoh. Perintah kedua memeriksa semua contoh di tabel.

**Selesai kalau** uji menampilkan `fail 0` dan kamu bisa menyebutkan penyebabnya dalam satu kalimat.
