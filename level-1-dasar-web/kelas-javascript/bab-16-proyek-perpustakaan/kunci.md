# Kunci Bab 16. Proyek Perpustakaan

[Kembali ke materi](materi.md)

Tidak ada aplikasi jadi, karena HTML dan CSS-nya milikmu. Yang ada: potongan untuk bagian yang paling sering
macet, dan rubrik.

## `api.mjs`: satu pintu untuk data

```js
const ALAMAT = new URL("../data/buku.json", import.meta.url);

export async function ambilSemuaBuku() {
  const respons = await fetch(ALAMAT);
  if (!respons.ok) {
    throw new Error(`Server menjawab ${respons.status}`);
  }
  return respons.json();
}

export async function ambilBuku(id) {
  const semua = await ambilSemuaBuku();
  return semua.find((b) => b.id === id) ?? null;
}
```

`import.meta.url` adalah alamat file modul itu sendiri, sehingga path data benar dari halaman mana pun
(`index.html` maupun `buku/detail.html`). Di Kelas Node, cukup isi kedua fungsi ini yang diganti.

## `logika.mjs`: contoh fungsi murni

```js
export function saring(buku, { kata = "", kategori = "semua" } = {}) {
  const k = kata.trim().toLowerCase();
  return buku.filter(
    (b) =>
      (b.judul.toLowerCase().includes(k) || b.penulis.toLowerCase().includes(k)) &&
      (kategori === "semua" || b.kategori === kategori),
  );
}

export function tambahKeDaftar(daftar, buku, maks = 3) {
  if (buku.stok === 0) return { daftar, error: "Buku sedang habis." };
  if (daftar.includes(buku.id)) return { daftar, error: "Buku sudah ada di daftar." };
  if (daftar.length >= maks) return { daftar, error: `Maksimal ${maks} buku.` };
  return { daftar: [...daftar, buku.id], error: null };
}

export function bacaId(teks) {
  const id = Number(teks);
  return Number.isInteger(id) && id > 0 ? id : null;
}
```

Fungsi mengembalikan `{ daftar, error }` alih-alih melempar error, karena "daftar penuh" adalah keadaan
normal yang ditampilkan ke pengguna, bukan kesalahan program.

## Tanggal ambil

```js
export function validasiTanggal(teks, hariIni = new Date()) {
  if (!teks) return "Pilih tanggal ambil.";
  const tanggal = new Date(teks + "T00:00:00");
  const awal = new Date(hariIni.getFullYear(), hariIni.getMonth(), hariIni.getDate());
  const akhir = new Date(awal);
  akhir.setDate(akhir.getDate() + 7);
  if (tanggal < awal) return "Tanggal ambil tidak boleh sebelum hari ini.";
  if (tanggal > akhir) return "Tanggal ambil paling lambat 7 hari lagi.";
  return null;
}
```

`hariIni` dijadikan parameter supaya bisa diuji dengan tanggal tetap. Kalau memakai `new Date()` di dalam
fungsi, ujinya akan gagal besok.

## Rubrik

| Aspek | 0 | 1 | 2 |
|---|---|---|---|
| Empat keadaan katalog | hanya berhasil | 2–3 keadaan | keempatnya, dengan coba lagi |
| Cari dan filter | tidak ada | salah satu | bersamaan, tanpa fetch ulang |
| Halaman detail | tidak ada | tanpa penanganan id salah | semua kasus id salah tertangani |
| Daftar pinjam | tidak tersimpan | tersimpan, aturan bolong | semua aturan, terlihat di semua halaman |
| Form pinjam | tanpa validasi | sebagian | aksesibel, tanggal benar |
| Struktur modul | satu file besar | sebagian terpisah | sesuai struktur, logika murni |
| Uji logika | tidak ada | < 10 kasus | ≥ 10 kasus lulus |
| Keamanan dan Console | innerHTML untuk data | ada error di Console | bersih |

Lulus: minimal 13 dari 16.
