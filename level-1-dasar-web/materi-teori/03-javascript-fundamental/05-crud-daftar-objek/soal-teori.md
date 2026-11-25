# Soal Teori: CRUD pada Daftar Objek

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

```javascript
const buku = [
  { id: 1, judul: "Laskar Pelangi", dipinjam: false },
  { id: 2, judul: "Bumi Manusia", dipinjam: true },
  { id: 3, judul: "Cantik Itu Luka", dipinjam: false },
];
```

---

## Soal 1: Operasi apa?

Tentukan huruf CRUD-nya:

a. Menandai buku id 3 sedang dipinjam
b. Menampilkan semua buku yang tersedia
c. Menambah buku baru ke katalog
d. Menghapus buku yang rusak dari katalog

## Soal 2: Kenapa `id`?

Kenapa operasi ubah dan hapus sebaiknya berdasarkan `id`, bukan berdasarkan judul atau
posisi (index) di array? Berikan dua alasan.

## Soal 3: `id` baru

Seorang teman membuat id buku baru dengan `buku.length + 1`.

a. Untuk data di atas, id berapa yang dihasilkan?
b. Kalau buku id 2 dihapus dulu, lalu buku baru ditambahkan, id berapa yang dihasilkan?
   Apa masalahnya?

## Soal 4: Tulis fungsi

Tulis fungsi dengan gaya **membuat array baru** (tanpa `push` dan `splice`):

a. `tambahBuku(daftar, judul)` yang mengembalikan daftar baru dengan buku baru (belum dipinjam).
b. `pinjamBuku(daftar, id)` yang mengembalikan daftar baru dengan buku itu bertanda
   `dipinjam: true`.
c. `hapusBuku(daftar, id)`.

## Soal 5: Jebakan `splice`

```javascript
const index = buku.findIndex((b) => b.id === 7);
buku.splice(index, 1);
console.log(buku.map((b) => b.id));
```

Apa output-nya? Kenapa ini berbahaya, dan bagaimana mencegahnya?

## Soal 6: Mengubah hasil `find`

```javascript
const b = buku.find((x) => x.id === 1);
b.dipinjam = true;
console.log(buku[0].dipinjam);
```

Apa output-nya? Jelaskan dengan konsep salinan vs rujukan.

## Soal 7: Spread

```javascript
const lama = { id: 2, judul: "Bumi Manusia", dipinjam: true };
const baru = { ...lama, dipinjam: false };
console.log(lama.dipinjam, baru.dipinjam, baru.judul);
```

## Soal 8: Memisahkan lapisan

Sebutkan dua keuntungan memisahkan fungsi logika (`tambahBuku`, `pinjamBuku`) dari kode yang
membaca input `readline` dan menampilkan `console.log`.
