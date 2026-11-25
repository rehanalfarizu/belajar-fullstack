# CRUD pada Daftar Objek: Tambah, Lihat, Ubah, Hapus

> Waktu baca: 25 menit. Prasyarat: [array dan method array](../04-array-dan-method-array/teori.md).

## Kenapa ini penting

Hampir setiap aplikasi adalah variasi dari empat operasi yang sama, disingkat **CRUD**:

| Huruf | Operasi | Contoh |
|---|---|---|
| **C**reate | Tambah data | Daftar akun, tambah produk |
| **R**ead | Lihat data | Daftar pesanan, detail produk |
| **U**pdate | Ubah data | Ganti alamat, tandai lunas |
| **D**elete | Hapus data | Hapus item dari keranjang |

Di topik ini datanya masih berupa array di memori. Di Fase 3, array itu diganti tabel
database dan setiap operasi jadi satu endpoint API (`POST`, `GET`, `PUT`, `DELETE`). Di Fase
4, operasi yang sama mengubah state React. Polanya tetap sama, jadi kuasai dulu di sini.

## Data yang akan kita olah

```javascript
let kontak = [
  { id: 1, nama: "Andi", telepon: "0811" },
  { id: 2, nama: "Budi", telepon: "0812" },
];
```

Setiap data punya **`id`** yang unik. Nama bisa kembar, nomor bisa berganti, tapi `id` tidak
pernah berubah dan tidak pernah dipakai dua kali. Semua operasi Read, Update, dan Delete
mencari data berdasarkan `id`, bukan berdasarkan nama.

## Dua gaya: mengubah langsung atau membuat yang baru

Ada dua cara melakukan CRUD pada array:

1. **Mengubah langsung** (*mutable*): `push`, `splice`, mengganti properti objek.
2. **Membuat array baru** (*immutable*): `[...arr, baru]`, `map`, `filter`.

Keduanya benar untuk program kecil. Topik ini memakai gaya kedua sebagai utama, karena:

- React mewajibkannya. Kalau state diubah langsung, tampilan tidak ikut berubah.
- Data lama tetap utuh, jadi lebih mudah mencari bug ("sebelum dan sesudah").
- Fungsinya bisa diuji dengan mudah: input sama, output sama.

## Create: tambah data

```javascript
function idBerikutnya(daftar) {
  if (daftar.length === 0) return 1;
  return Math.max(...daftar.map((k) => k.id)) + 1;
}

function tambahKontak(daftar, nama, telepon) {
  const baru = { id: idBerikutnya(daftar), nama, telepon };
  return [...daftar, baru];
}

kontak = tambahKontak(kontak, "Citra", "0813");
// kontak[2] = { id: 3, nama: "Citra", telepon: "0813" }
```

- `[...daftar, baru]` = array baru berisi semua isi lama, ditambah `baru` di akhir.
- `{ nama, telepon }` adalah singkatan dari `{ nama: nama, telepon: telepon }`.
- `idBerikutnya` mengecek array kosong lebih dulu, karena `Math.max()` tanpa isi
  menghasilkan `-Infinity`.

Kenapa tidak memakai `daftar.length + 1` sebagai id? Kalau kontak id 2 dihapus, `length`
turun, dan id baru bisa sama dengan id yang masih ada.

## Read: lihat data

```javascript
function cariKontak(daftar, id) {
  return daftar.find((k) => k.id === id);
}

cariKontak(kontak, 2); // { id: 2, nama: "Budi", ... }
cariKontak(kontak, 9); // undefined
```

Untuk banyak hasil, pakai `filter` (misalnya semua kontak yang namanya mengandung "an").

## Update: ubah data

```javascript
function ubahTelepon(daftar, id, teleponBaru) {
  return daftar.map((k) => (k.id === id ? { ...k, telepon: teleponBaru } : k));
}

kontak = ubahTelepon(kontak, 2, "0899");
```

Baca isi `map`: "untuk setiap kontak, kalau id-nya cocok, buat salinan dengan telepon baru;
kalau tidak, biarkan apa adanya". `{ ...k, telepon: teleponBaru }` menyalin semua properti
`k`, lalu menimpa `telepon`. Objek lama tidak disentuh.

## Delete: hapus data

```javascript
function hapusKontak(daftar, id) {
  return daftar.filter((k) => k.id !== id);
}

kontak = hapusKontak(kontak, 1);
// tinggal Budi dan Citra
```

"Ambil semua kecuali yang id-nya ini."

### Versi mengubah langsung, dan jebakannya

```javascript
const index = daftar.findIndex((k) => k.id === id);
daftar.splice(index, 1); // hapus 1 isi mulai dari index
```

Kalau `id` tidak ditemukan, `findIndex` mengembalikan **−1**, dan `splice(-1, 1)` menghapus
isi **terakhir**. Data yang salah terhapus tanpa pesan error. Kalau memakai gaya ini, selalu
cek dulu:

```javascript
if (index === -1) return false;
```

## Kalau data tidak ditemukan

Setiap operasi yang memakai `id` harus memutuskan: kalau `id` tidak ada, apa yang terjadi?
Pilihannya: kembalikan `undefined`/`null`, kembalikan `false`, atau lempar error (dibahas di
topik [error handling](../10-error-handling/teori.md)). Yang penting **diputuskan dan
konsisten**, bukan dibiarkan terjadi kebetulan.

Di API nanti, keputusan ini menjadi status `404 Not Found`.

## Memisahkan logika dari input/output

Soal todo list meminta program interaktif di terminal dengan modul `readline`. Godaan
terbesarnya adalah menulis semua logika di dalam fungsi pembaca input. Hasilnya sulit dibaca
dan tidak bisa diuji.

Pisahkan dua lapis:

```text
Lapis input/output (readline, console.log)
   │  membaca pilihan pengguna, menampilkan hasil
   ▼
Lapis logika (tambah, cari, ubah, hapus)
   └─ fungsi murni: terima data, kembalikan data baru, tanpa console.log
```

Fungsi seperti `tambahKontak` dan `hapusKontak` di atas tidak tahu apa-apa soal terminal.
Mereka bisa dipakai ulang di program terminal, di API Express, atau di React. Pemisahan ini
adalah bentuk paling awal dari arsitektur berlapis (*routes → controllers → services*) yang
kamu pakai di Fase 3.

## Kesalahan umum

- **Mencari berdasarkan nama atau index**, bukan `id`.
- **`id = length + 1`**, yang bisa menghasilkan id kembar setelah ada yang dihapus.
- **`splice` dengan hasil `findIndex` −1.**
- **Mengubah objek hasil `find` langsung**, lalu bingung kenapa data di tempat lain ikut
  berubah (ingat salinan vs rujukan).
- **Logika bercampur dengan `console.log` dan `readline`.**

## Ringkasan

- CRUD = Create, Read, Update, Delete. Selalu berdasarkan `id` yang unik.
- Create: `[...daftar, baru]`. Read: `find`/`filter`. Update: `map` + `{ ...obj, ubahan }`.
  Delete: `filter`.
- Putuskan apa yang terjadi kalau `id` tidak ditemukan.
- Pisahkan fungsi logika dari kode input/output.

## Lanjut

- Praktikum: [todo list CLI](../../../materi-praktikum/03-latihan-javascript/soal/05-todo-list-cli.md).
- Topik berikutnya: [Object dan destructuring](../06-object-dan-destructuring/teori.md).
