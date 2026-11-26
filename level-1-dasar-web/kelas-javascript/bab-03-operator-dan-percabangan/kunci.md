# Kunci Bab 3. Operator dan Percabangan

[Kembali ke materi](materi.md)

## Level 1

```js
function statusStok(stok) {
  if (stok === 0) {
    return "habis";
  } else if (stok <= 3) {
    return "tinggal sedikit";
  }
  return "tersedia";
}
```

`else` di akhir tidak perlu: kalau dua kondisi di atas tidak terpenuhi, kode langsung lanjut ke `return
"tersedia"`.

## Level 2

```js
function bolehPinjam(punyaKartu, sedangDipinjam, punyaDenda) {
  return punyaKartu && sedangDipinjam < 3 && !punyaDenda;
}
```

Ekspresi perbandingan sudah menghasilkan `true`/`false`. Tidak perlu `if (...) { return true; } else {
return false; }`.

## Level 3

```js
function hitungDenda(hariTerlambat, jenisAnggota) {
  let tarif;
  if (jenisAnggota === "mahasiswa") {
    tarif = 1000;
  } else if (jenisAnggota === "dosen") {
    tarif = 500;
  } else {
    return null;
  }

  if (hariTerlambat <= 0) {
    return 0;
  }

  const denda = hariTerlambat * tarif;
  return denda > 20000 ? 20000 : denda;
}
```

Pola yang dipakai: **tangani kasus yang tidak valid lebih dulu** (jenis tidak dikenal, hari ≤ 0), lalu
hitung kasus normal. Kodenya lebih datar dan mudah dibaca daripada `if` bersarang.

`Math.min(denda, 20000)` adalah cara lain menulis baris terakhir.
