# Kunci Bab 14. Error dan Debugging

[Kembali ke materi](materi.md)

## Level 1

```js
function bagiRata(total, orang) {
  if (!Number.isInteger(orang) || orang < 1) {
    throw new Error("Jumlah orang harus bilangan bulat positif");
  }
  if (total < 0) {
    throw new Error("Total tidak boleh negatif");
  }
  return Math.ceil(total / orang);
}
```

## Level 2

| Bug | Gejala | Penyebab | Perbaikan |
|---|---|---|---|
| 1 | Semua transaksi masuk ke `masuk` | `t.jenis = "masuk"` **mengisi**, bukan membandingkan, dan hasilnya selalu "benar" | `===` |
| 2 | `terbesar` berisi objek, bukan angka | `hasil.terbesar = t` | `t.nominal` |
| 3 | Saldo terlalu besar | `masuk + keluar` | `masuk - keluar` |

Bug 1 menutupi bug 3: selama bug 1 ada, `keluar` selalu 0, sehingga bug 3 tidak terlihat. Itu sebabnya
memperbaiki satu per satu lalu menjalankan uji lagi lebih cepat daripada memperbaiki semua sekaligus.

## Level 3

```js
function bacaBaris(teks) {
  const bagian = teks.split(";");
  if (bagian.length !== 2) throw new Error("format salah");
  const nama = bagian[0].trim();
  if (nama === "") throw new Error("nama kosong");
  const nominal = Number(bagian[1].trim());
  if (!Number.isInteger(nominal) || nominal <= 0) throw new Error("nominal tidak valid");
  return { nama, nominal };
}

function proses(baris) {
  const valid = [];
  const ditolak = [];
  baris.forEach((teks, i) => {
    try {
      valid.push(bacaBaris(teks));
    } catch (error) {
      ditolak.push({ baris: i + 1, alasan: error.message });
    }
  });
  return { valid, ditolak };
}
```

`bacaBaris` fokus pada satu baris dan melempar error. `proses` menangkap per baris sehingga satu baris rusak
tidak menghentikan yang lain. `forEach((isi, indeks) => ...)` memberi nomor indeks tanpa `for` manual.
Pemisahan "periksa satu" dan "kumpulkan semua" ini dipakai lagi saat mengimpor data di server.
