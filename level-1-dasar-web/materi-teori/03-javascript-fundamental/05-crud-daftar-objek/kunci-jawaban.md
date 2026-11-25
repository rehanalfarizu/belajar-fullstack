# Kunci Jawaban: CRUD pada Daftar Objek

Semua output sudah dicek dengan Node.js 22.

---

## Soal 1

a. **U**pdate
b. **R**ead
c. **C**reate
d. **D**elete

## Soal 2

- **Judul bisa kembar** (dua eksemplar buku yang sama), jadi yang terubah atau terhapus bisa
  yang salah.
- **Posisi berubah** setiap kali ada data yang ditambah, dihapus, atau diurutkan. Index 1
  hari ini bisa jadi buku lain besok.
- `id` tidak pernah berubah, tidak pernah kembar, dan di database nanti menjadi *primary key*.

## Soal 3

a. `3 + 1` = **4**. Benar untuk saat ini.
b. Setelah id 2 dihapus, `length` = 2, jadi id baru = **3**. Padahal id 3 masih dipakai
   "Cantik Itu Luka". Sekarang ada dua buku dengan id 3, dan operasi berdasarkan id menjadi
   kacau.

Gunakan id terbesar + 1:

```javascript
const idBaru = Math.max(...daftar.map((b) => b.id)) + 1;
```

(dengan pengecekan array kosong lebih dulu). Di database nanti, id dibuat otomatis oleh
database.

## Soal 4

```javascript
function tambahBuku(daftar, judul) {
  const id = daftar.length === 0 ? 1 : Math.max(...daftar.map((b) => b.id)) + 1;
  return [...daftar, { id, judul, dipinjam: false }];
}

function pinjamBuku(daftar, id) {
  return daftar.map((b) => (b.id === id ? { ...b, dipinjam: true } : b));
}

function hapusBuku(daftar, id) {
  return daftar.filter((b) => b.id !== id);
}
```

## Soal 5

Output: **`[1, 2]`**.

Id 7 tidak ada, jadi `findIndex` mengembalikan −1. `splice(-1, 1)` menghapus isi **terakhir**
(buku id 3), padahal buku itu tidak salah apa-apa. Tidak ada pesan error.

Pencegahan:

```javascript
const index = buku.findIndex((b) => b.id === 7);
if (index === -1) {
  console.log("Buku tidak ditemukan");
} else {
  buku.splice(index, 1);
}
```

Atau pakai `filter`, yang aman: id yang tidak ada tidak menghapus apa pun.

## Soal 6

Output: **`true`**.

`find` mengembalikan **rujukan** ke objek yang sama di dalam array, bukan salinan. Mengubah
`b` berarti mengubah objek di `buku[0]`. Kalau ingin data asli tetap utuh, buat salinan
dengan `{ ...b, dipinjam: true }`.

## Soal 7

```text
true false Bumi Manusia
```

Spread menyalin semua properti `lama` ke objek baru, lalu `dipinjam: false` menimpa nilai
yang tersalin. Objek `lama` tidak berubah.

## Soal 8

Contoh keuntungan:

- **Bisa diuji**: fungsi logika bisa dites dengan `node:test` tanpa harus mengetik di
  terminal.
- **Bisa dipakai ulang**: fungsi yang sama dipakai di program terminal, di API Express, atau
  di React.
- **Lebih mudah dibaca**: setiap fungsi punya satu tugas, dan alur menu terpisah dari aturan
  bisnis.
- **Lebih mudah mencari bug**: kalau hasil salah, kamu tahu bug-nya di lapis logika atau di
  lapis tampilan.
