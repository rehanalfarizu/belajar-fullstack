# Soal Teori: Prinsip Software Engineering

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Sebelum menulis kode

Dosen memintamu membuat fitur "poin anggota perpustakaan": setiap peminjaman yang dikembalikan tepat
waktu memberi 10 poin. Tulis empat hal yang perlu jelas sebelum menulis kode (pengguna, input/output,
aturan, kasus tepi), lengkap dengan isinya.

## Soal 2: Pisahkan

```js
app.post("/checkout", async (req, res) => {
  const items = req.body.items;
  let total = 0;
  for (const i of items) total += i.harga * i.qty;
  if (total > 500000) total = total * 0.9;
  await db.query("INSERT INTO pesanan (total) VALUES ($1)", [total]);
  res.json({ total });
});
```

a. Sebutkan tiga tanggung jawab yang tercampur.
b. Tulis fungsi murni `hitungTotal(items)` yang memisahkan aturan bisnisnya.
c. Ada satu masalah keamanan juga di kode ini. Apa?

## Soal 3: Tulis test

Tulis tiga test `node:test` untuk `hitungTotal` dari soal 2: keranjang kosong, total di bawah batas
diskon, dan total di atas batas diskon.

## Soal 4: Prinsip mana?

a. "Sekalian saja kita buat sistem plugin, siapa tahu nanti butuh."
b. Rumus pajak yang sama ditulis di lima file.
c. Satu baris berisi tiga operator ternary bersarang supaya "ringkas".

## Soal 5: DRY yang kebablasan

`formatHargaBuku()` dan `formatDendaAnggota()` kebetulan sama-sama menghasilkan `"Rp1.000"`. Temanmu
menggabungkannya menjadi satu fungsi `format(nilai, jenis)`. Bulan depan, denda harus ditampilkan
dengan tulisan merah dan kata "(belum lunas)". Apa yang mungkin terjadi pada fungsi gabungannya?

## Soal 6: Nama

Beri nama yang lebih jujur:

```js
const d = 7;
function chk(u) { return u.r === "admin" || u.r === "petugas"; }
const arr2 = list.filter((x) => !x.k);
```

## Soal 7: Commit

Kamu memperbaiki bug denda, merapikan indentasi 20 file, dan menambah fitur ekspor PDF. Bagaimana
sebaiknya commit-nya, dan kenapa?
