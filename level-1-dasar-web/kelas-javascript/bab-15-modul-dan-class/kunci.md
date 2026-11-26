# Kunci Bab 15. Modul dan Class

[Kembali ke materi](materi.md)

## Level 1

`01-logika.mjs`:

```js
export function hitungDenda(hari) {
  return Math.max(hari, 0) * 1000;
}

export function formatRupiah(n) {
  return "Rp" + n.toLocaleString("id-ID");
}
```

Baris `import` di `01-main.mjs` sudah disiapkan. Hapus komentar dua fungsi lama.

## Level 2

```js
class Rekening {
  #saldo;
  #riwayat = [];

  constructor(saldoAwal = 0) {
    this.#saldo = saldoAwal;
  }

  get saldo() {
    return this.#saldo;
  }

  #periksa(n) {
    if (!(n > 0)) {
      throw new Error("Nominal harus positif");
    }
  }

  setor(n) {
    this.#periksa(n);
    this.#saldo += n;
    this.#riwayat.push({ jenis: "setor", nominal: n });
  }

  tarik(n) {
    this.#periksa(n);
    if (n > this.#saldo) {
      throw new Error("Saldo tidak cukup");
    }
    this.#saldo -= n;
    this.#riwayat.push({ jenis: "tarik", nominal: n });
  }

  riwayat() {
    return [...this.#riwayat];
  }
}
```

`!(n > 0)` juga menolak `NaN` (karena `NaN > 0` adalah `false`), sedangkan `n <= 0` tidak. Method privat
`#periksa` menghindari menulis pemeriksaan yang sama dua kali.

## Level 3

Contoh `logika.mjs`:

```js
export const tambah = (daftar, judul, id) => [...daftar, { id, judul: judul.trim(), selesai: false }];
export const ubahStatus = (daftar, id, selesai) =>
  daftar.map((b) => (b.id === id ? { ...b, selesai } : b));
export const hapus = (daftar, id) => daftar.filter((b) => b.id !== id);
export const ringkasan = (daftar) =>
  `${daftar.filter((b) => b.selesai).length} dari ${daftar.length} selesai`;
```

`id` dikirim dari luar (`crypto.randomUUID()` dipanggil di `main.mjs`), supaya `tambah` tetap murni: masukan
sama, hasil selalu sama, dan mudah diuji.
