# Soal Teori: Props, Emit, dan Slot

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Props

Tulis `defineProps` untuk komponen `KartuAnggota` dengan aturan: `nama` (teks, wajib), `poin`
(angka, bawaan 0, tidak boleh negatif), dan `aktif` (boolean, bawaan `true`). Lalu tulis cara
memakainya untuk anggota "Rina" dengan poin 75 yang tidak aktif.

## Soal 2: Angka atau teks?

```vue
<KartuAnggota nama="Rina" poin="75" />
```

Apa tipe `poin` yang diterima komponen? Apa akibatnya kalau komponen menghitung `poin + 25`?

## Soal 3: Mengubah props

```js
const props = defineProps({ poin: Number });
function tambahBonus() {
  props.poin += 10;
}
```

Apa yang terjadi? Tulis ulang dengan emit, termasuk kode di parent.

## Soal 4: Ikuti alirannya

`DaftarBuku` (parent) menampilkan banyak `KartuBuku`. Saat tombol "Kembalikan" di sebuah kartu
diklik, buku itu harus hilang dari daftar. Jelaskan alurnya langkah demi langkah: siapa yang memegang
data, siapa yang memanggil emit, dan siapa yang mengubah data.

## Soal 5: Slot

Komponen `Dialog` punya judul, isi, dan tombol di bawah. Halaman A ingin tombol "Simpan" dan "Batal",
halaman B hanya tombol "Tutup". Tulis template `Dialog` dengan slot, dan contoh pemakaian dari
halaman B.

## Soal 6: Validator sebagai pengaman?

Temanmu berkata: "Aku sudah pasang validator di `defineEmits`, jadi data `pinjam` yang dikirim pasti
benar." Apakah benar? Jelaskan.

## Soal 7: Komponen input

Tulis komponen `InputTanggal` yang bisa dipakai dengan `<InputTanggal v-model="jatuhTempo" />`.
