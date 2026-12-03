# Kunci Jawaban: Prinsip Software Engineering

Contoh `denda.js` dan test-nya di teori dijalankan dengan `node --test` (Node 22). Jalankan juga test
yang kamu tulis untuk soal 3.

---

## Soal 1

Contoh:

- **Pengguna**: anggota (melihat poin), petugas (mencatat pengembalian).
- **Input/output**: input tanggal jatuh tempo dan tanggal kembali; output poin bertambah 10 atau 0,
  dan total poin anggota.
- **Aturan**: 10 poin kalau dikembalikan pada atau sebelum jatuh tempo. Satu peminjaman hanya bisa
  memberi poin sekali.
- **Kasus tepi**: dikembalikan tepat di hari jatuh tempo (dapat atau tidak?), pengembalian dicatat
  ulang karena salah input, peminjaman yang dibatalkan, zona waktu saat lewat tengah malam.

## Soal 2

a. Membaca request (HTTP), menghitung total dan diskon (aturan bisnis), dan menyimpan ke database
   (data). Ditambah menjawab response.

b.
```js
const BATAS_DISKON = 500000;
const PERSEN_DISKON = 10;

function hitungTotal(items) {
  const subtotal = items.reduce((t, i) => t + i.harga * i.qty, 0);
  if (subtotal > BATAS_DISKON) {
    return subtotal - Math.floor((subtotal * PERSEN_DISKON) / 100);
  }
  return subtotal;
}
```

(Memakai bilangan bulat, bukan `total * 0.9`, supaya tidak muncul pecahan aneh.)

c. **Harga diambil dari body request.** Pembeli bisa mengirim `harga: 1`. Backend seharusnya
   menerima id barang dan jumlah saja, lalu mengambil harga dari database.

## Soal 3

```js
const test = require("node:test");
const assert = require("node:assert/strict");
const { hitungTotal } = require("./checkout");

test("keranjang kosong totalnya 0", () => {
  assert.equal(hitungTotal([]), 0);
});

test("di bawah batas tidak dapat diskon", () => {
  assert.equal(hitungTotal([{ harga: 100000, qty: 2 }]), 200000);
});

test("di atas batas dapat diskon 10%", () => {
  assert.equal(hitungTotal([{ harga: 300000, qty: 2 }]), 540000);
});
```

Bonus: test untuk tepat di batas (`500000`), supaya jelas apakah "di atas" berarti `>` atau `>=`.

## Soal 4

a. YAGNI · b. DRY · c. KISS

## Soal 5

Fungsi gabungan mulai berisi `if (jenis === "denda") ...` untuk warna dan teks tambahan. Setiap
perubahan untuk denda berisiko merusak tampilan harga buku, dan sebaliknya. Fungsi yang tadinya
sederhana menjadi rumit karena dua kebutuhan berbeda dipaksa bersatu. Kedua fungsi hanya kebetulan
mirip, artinya berbeda. Lebih baik dipisah, dan keduanya boleh memakai fungsi kecil bersama seperti
`formatRupiah(angka)`.

## Soal 6

```js
const lamaPinjamHari = 7;
function bisaMengelolaBuku(user) { return user.role === "admin" || user.role === "petugas"; }
const pinjamanBelumKembali = daftarPinjaman.filter((p) => !p.sudahKembali);
```

(Nama persisnya boleh berbeda, asal menjelaskan isi dan tujuan.)

## Soal 7

Tiga commit (dan sebaiknya tiga branch/pull request terpisah):

1. `fix: perbaiki perhitungan denda saat terlambat lebih dari 50 hari`
2. `chore: rapikan indentasi dengan formatter` (jenis commit di repo ini ada di
   [topik commit](../../../00-computing-fundamentals/git/materi-teori/01-repository-dan-commit/teori.md))
3. `feat: ekspor laporan peminjaman ke PDF`

Alasannya: reviewer bisa memahami setiap perubahan, perbaikan bug bisa dirilis tanpa menunggu fitur
baru, dan kalau fitur PDF bermasalah, commit itu bisa dibatalkan tanpa ikut membatalkan perbaikan
bug. Perubahan indentasi di 20 file juga tidak menenggelamkan perubahan penting di dalam diff.
