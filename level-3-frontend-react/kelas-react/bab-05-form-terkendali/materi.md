# Bab 5. Form Terkendali dan Validasi

> Prasyarat: [Bab 4](../bab-04-daftar-dan-kondisi/materi.md) dan Kelas JavaScript [bab 11](../../../level-1-dasar-web/kelas-javascript/bab-11-form/materi.md).
> Kode contoh di folder [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

## 5.1 Input terkendali

Di Kelas JavaScript, isi input dibaca saat dibutuhkan (`input.value`). Di React, cara yang umum adalah
**input terkendali** (*controlled*): isi input selalu sama dengan state.

```jsx
const [nama, setNama] = useState("");
<input value={nama} onChange={(e) => setNama(e.target.value)} />
```

Alurnya: pengguna mengetik → `onChange` → `setNama` → render ulang → input menampilkan `nama` yang baru.
Karena state selalu tahu isi input, kamu bisa memvalidasi saat mengetik, mengosongkan form, mengisi form
dengan data lama (form ubah), atau menonaktifkan tombol kirim, tanpa menyentuh DOM.

| Elemen | Nilai | Dibaca dari |
|---|---|---|
| `<input>`, `<textarea>` | `value={...}` | `e.target.value` (selalu **teks**) |
| `<select>` | `value={...}` di `<select>`, bukan `selected` di `<option>` | `e.target.value` |
| checkbox | `checked={...}` | `e.target.checked` |

`value` tanpa `onChange` membuat input tidak bisa diketik (React memberi peringatan).

## 5.2 Form lengkap

Kode: `contoh/01-form-pinjam.jsx`

```jsx
import { useState } from "react";

const KOSONG = { nama: "", nim: "", jumlah: "1" };

export function validasi(data) {
  const error = {};
  if (data.nama.trim().length < 3) error.nama = "Nama minimal 3 huruf";
  if (!/^\d{2}\.\d{2}\.\d{4}$/.test(data.nim)) error.nim = "Format NIM: 22.11.0001";
  return error;
}

export default function FormPinjam() {
  const [data, setData] = useState(KOSONG);
  const [error, setError] = useState({});
  const [terkirim, setTerkirim] = useState(null);

  function ubah(e) {
    const { name, value } = e.target;
    setData((lama) => ({ ...lama, [name]: value }));     // satu fungsi untuk semua input
  }

  function kirim(e) {
    e.preventDefault();                                  // jangan muat ulang halaman
    const hasil = validasi(data);
    setError(hasil);
    if (Object.keys(hasil).length > 0) return;
    setTerkirim({ ...data, jumlah: Number(data.jumlah) });
    setData(KOSONG);
  }

  return (
    <form onSubmit={kirim} noValidate>
      <label htmlFor="nama">Nama</label>
      <input id="nama" name="nama" value={data.nama} onChange={ubah}
        aria-invalid={Boolean(error.nama)} aria-describedby="nama-error" />
      {error.nama && <p id="nama-error">{error.nama}</p>}

      <label htmlFor="nim">NIM</label>
      <input id="nim" name="nim" value={data.nim} onChange={ubah}
        aria-invalid={Boolean(error.nim)} aria-describedby="nim-error" />
      {error.nim && <p id="nim-error">{error.nim}</p>}

      <label htmlFor="jumlah">Jumlah buku</label>
      <select id="jumlah" name="jumlah" value={data.jumlah} onChange={ubah}>
        <option>1</option>
        <option>2</option>
        <option>3</option>
      </select>

      <button type="submit">Ajukan</button>
      {terkirim && <p role="status">Diajukan: {terkirim.nama} ({terkirim.nim}), {terkirim.jumlah} buku</p>}
    </form>
  );
}
```

### Hasilnya

```
— Kirim dengan nama pendek dan NIM kosong —
Nama [Al]
Nama minimal 3 huruf
NIM [_____]
Format NIM: 22.11.0001
Jumlah buku [1 ▾] [Ajukan]

— Setelah diperbaiki dan dikirim —
Nama [_____] NIM [_____] Jumlah buku [1 ▾] [Ajukan]
Diajukan: Ali Rahman (22.11.0007), 2 buku
```

| Kode | Arti |
|---|---|
| `[name]: value` | *Computed property*: nama properti diambil dari variabel. Satu fungsi `ubah` untuk semua input, asal setiap input punya `name` yang sama dengan nama field di state. |
| `e.preventDefault()` | Mencegah browser mengirim form dan memuat ulang halaman |
| `noValidate` | Matikan validasi bawaan browser supaya pesan dan gayanya kita yang atur |
| `validasi(data)` | **Fungsi murni** di luar komponen: mudah diuji tanpa merender apa pun |
| `aria-invalid`, `aria-describedby` | Pembaca layar membacakan bahwa input salah, beserta pesannya (Kelas JavaScript bab 11) |
| `Number(data.jumlah)` | Nilai input selalu teks. Ubah saat dikirim, bukan di setiap ketikan. |

## 5.3 Kapan menampilkan error

| Waktu | Kelebihan | Kekurangan |
|---|---|---|
| Saat kirim | Tidak mengganggu saat mengetik | Pengguna baru tahu di akhir |
| Saat keluar dari input (`onBlur`) | Seimbang | Perlu state "sudah disentuh" per field |
| Setiap ketikan | Langsung | Error muncul saat pengguna baru mulai mengetik |

Pola umum: tampilkan saat kirim, lalu setelah ada error, perbarui setiap ketikan supaya pesan hilang begitu
diperbaiki.

## 5.4 Alternatif: tidak terkendali dengan `FormData`

Untuk form sederhana yang hanya dibaca saat dikirim, cara Kelas JavaScript tetap sah:

```jsx
function kirim(e) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.currentTarget));
}
<form onSubmit={kirim}><input name="nama" defaultValue="" /></form>
```

`defaultValue` mengisi nilai awal tanpa mengendalikan input. Pakai terkendali kalau butuh reaksi saat
mengetik. Untuk form besar, banyak tim memakai pustaka seperti React Hook Form, yang dasarnya sama.

Validasi di frontend hanya untuk kenyamanan. Backend tetap memvalidasi (Kelas Node bab 6).

## Kesalahan umum

- `value` tanpa `onChange`, atau berganti dari `undefined` ke teks (peringatan *uncontrolled to controlled*).
  Selalu beri nilai awal `""`.
- Lupa `e.preventDefault()`: halaman dimuat ulang dan state hilang.
- `name` input tidak sama dengan nama field di state.
- Menyimpan angka dari input tanpa `Number()`.
- Pesan error hanya berupa warna merah.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.jsx`). Jalankan dari folder `kelas-react`:

```bash
npm run uji -- bab-05-form-terkendali/latihan/
```

Untuk melihat komponenmu di browser, jalankan `npm run dev` lalu pilih filenya di galeri. Kerjakan sampai semua uji lulus. Jangan ubah file `.test.jsx`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Ketik ulang form

File: [`latihan/00-pemanasan.jsx`](latihan/00-pemanasan.jsx)

Ketik ulang `contoh/01-form-pinjam.jsx`. Hapus `onChange` dari input nama dan coba mengetik. Lalu ganti nilai awal `nama` menjadi `undefined` dan lihat Console. Catat keduanya di `jawaban.md`.

**Selesai kalau:**
- [ ] Tahu kenapa input terkendali butuh `onChange` dan nilai awal.

### Level 1: Langganan info buku baru

File: [`latihan/01-langganan.jsx`](latihan/01-langganan.jsx), [`latihan/01-langganan.test.jsx`](latihan/01-langganan.test.jsx)

Form dengan input `Email` (type email) dan checkbox `Saya setuju menerima email`. Tombol `Daftar` `disabled` sampai email mengandung `@` dan `.` **dan** checkbox dicentang. Setelah dikirim: tampil `Terima kasih, sari@amikom.ac.id terdaftar.` (dengan `role="status"`), lalu email dikosongkan dan checkbox dilepas.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Validasi terpisah dan aksesibel

File: [`latihan/02-daftar-anggota.jsx`](latihan/02-daftar-anggota.jsx), [`latihan/02-daftar-anggota.test.jsx`](latihan/02-daftar-anggota.test.jsx)

Export fungsi murni `validasi({ nama, nim, prodi })` yang mengembalikan objek error: `nama` minimal 3 huruf (setelah trim) → `"Nama minimal 3 huruf"`; `nim` format `22.11.0001` → `"Format NIM salah"`; `prodi` wajib dipilih → `"Pilih program studi"`. Data benar → `{}`. Default export: form dengan input `Nama`, `NIM`, select `Program studi` (opsi kosong `-- pilih --` lalu tiga prodi), tombol `Daftar`. Error tampil setelah kirim pertama, setiap input salah diberi `aria-invalid="true"` dan `aria-describedby` ke pesannya, dan fokus pindah ke input salah yang **pertama**. Kalau sah, panggil props `onDaftar(data)` dengan nama sudah di-trim.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Form ubah buku

File: [`latihan/03-ubah-buku.jsx`](latihan/03-ubah-buku.jsx), [`latihan/03-ubah-buku.test.jsx`](latihan/03-ubah-buku.test.jsx)

Komponen `UbahBuku({ awal, onSimpan })`: form yang terisi dari `awal` (`{ judul, penulis, kategori, tahun, stok }`, angka berupa number). Field: `Judul`, `Penulis`, select `Kategori`, `Tahun` dan `Stok` (type number). Tombol `Simpan` `disabled` kalau belum ada yang berubah dibanding `awal`; tombol `Batal` mengembalikan semua isi ke `awal`. Saat disimpan, `onSimpan` menerima data dengan tipe yang benar: `tahun` dan `stok` berupa number (tahun kosong → `null`), teks di-trim. Stok negatif atau bukan bilangan bulat: tampilkan `Stok harus bilangan bulat ≥ 0` dan jangan simpan.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- Terkendali: `value` + `onChange`, checkbox `checked`.
- Satu fungsi `ubah` dengan `[name]: value`.
- Validasi sebagai fungsi murni, error dengan `aria-invalid` dan `aria-describedby`.

Berikutnya: [Bab 6. useEffect dan mengambil data](../bab-06-effect-dan-fetch/materi.md)
