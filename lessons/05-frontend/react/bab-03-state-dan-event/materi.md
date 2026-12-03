# Bab 3. State dan Event

> Prasyarat: [Bab 2](../bab-02-komponen-dan-props/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Props datang dari luar dan tidak bisa diubah. Data yang **berubah karena interaksi** (jumlah, teks yang
diketik, buku yang dipilih) disimpan di **state**.

## 3.1 `useState`

Kode: `contoh/01-penghitung.jsx`

```jsx
import { useState } from "react";

export default function Penghitung() {
  const [jumlah, setJumlah] = useState(0);

  function tambah() {
    setJumlah(jumlah + 1);
  }

  return (
    <div>
      <p>Buku dipinjam hari ini: {jumlah}</p>
      <button onClick={tambah}>Tambah</button>
      <button onClick={() => setJumlah(0)}>Atur ulang</button>
    </div>
  );
}
```

### Hasilnya

```
— Tampilan awal —
Buku dipinjam hari ini: 0
[Tambah] [Atur ulang]

— Setelah klik Tambah dua kali —
Buku dipinjam hari ini: 2
[Tambah] [Atur ulang]

— Setelah Atur ulang —
Buku dipinjam hari ini: 0
[Tambah] [Atur ulang]
```

| Kode | Arti |
|---|---|
| `import { useState } from "react"` | `useState` adalah **hook**: fungsi khusus React, namanya diawali `use` |
| `const [jumlah, setJumlah] = useState(0)` | `jumlah` = nilai sekarang, `setJumlah` = fungsi untuk menggantinya, `0` = nilai awal |
| `onClick={tambah}` | Berikan **fungsinya**, jangan panggil: `onClick={tambah()}` akan menjalankannya saat render |
| `onClick={() => setJumlah(0)}` | Fungsi panah kecil kalau perlu mengirim argumen |

Yang terjadi saat tombol diklik:

1. `setJumlah(1)` meminta React menyimpan nilai baru.
2. React **memanggil ulang** fungsi `Penghitung` (disebut *render ulang*).
3. Kali ini `useState` mengembalikan `1`, JSX yang dihasilkan berisi `1`.
4. React membandingkan hasil baru dengan yang lama, lalu hanya mengubah teks yang berbeda di DOM.

Inilah bedanya dengan Kelas JavaScript: kamu tidak pernah menulis `p.textContent = ...`. Kamu mengubah state,
React yang mengubah tampilan.

**Kenapa tidak `let jumlah = 0; jumlah++`?** Variabel biasa dibuat ulang setiap fungsi dipanggil, dan
mengubahnya tidak memberi tahu React untuk render ulang. Coba sendiri di pemanasan.

## 3.2 State adalah potret

Kode: `contoh/02-jebakan.jsx`

```jsx
import { useState } from "react";

export default function Jebakan() {
  const [n, setN] = useState(0);

  function tambahTigaSalah() {
    setN(n + 1);
    setN(n + 1);
    setN(n + 1);
  }

  function tambahTigaBenar() {
    setN((lama) => lama + 1);
    setN((lama) => lama + 1);
    setN((lama) => lama + 1);
  }

  return (
    <div>
      <p>Nilai: {n}</p>
      <button onClick={tambahTigaSalah}>+3 salah</button>
      <button onClick={tambahTigaBenar}>+3 benar</button>
    </div>
  );
}
```

### Hasilnya

```
— Setelah klik +3 salah —
Nilai: 1
[+3 salah] [+3 benar]

— Lalu klik +3 benar —
Nilai: 4
[+3 salah] [+3 benar]
```

Selama satu render, `n` adalah **potret** yang tidak berubah. `setN(n + 1)` tiga kali = `setN(0 + 1)` tiga
kali. Kalau nilai baru dihitung dari nilai lama, berikan **fungsi**: `setN((lama) => lama + 1)`. React
menjalankan fungsi-fungsi itu berurutan, masing-masing menerima hasil sebelumnya.

## 3.3 Objek dan array di state: selalu buat yang baru

Kode: `contoh/03-daftar.jsx`

```jsx
import { useState } from "react";

export default function DaftarPinjam() {
  const [daftar, setDaftar] = useState(["Laskar Pelangi"]);
  const [anggota, setAnggota] = useState({ nama: "Sari", poin: 10 });

  function tambah(judul) {
    setDaftar([...daftar, judul]);                     // array baru, bukan push
  }

  function hapus(judul) {
    setDaftar(daftar.filter((j) => j !== judul));      // array baru, bukan splice
  }

  function tambahPoin() {
    setAnggota({ ...anggota, poin: anggota.poin + 5 }); // objek baru, bukan anggota.poin += 5
  }

  return (
    <div>
      <p>
        {anggota.nama}: {anggota.poin} poin <button onClick={tambahPoin}>+5 poin</button>
      </p>
      <button onClick={() => tambah("Sapiens")}>Pinjam Sapiens</button>
      <ul>
        {daftar.map((judul) => (
          <li key={judul}>
            {judul} <button onClick={() => hapus(judul)}>Batal</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

### Hasilnya

```
— Setelah pinjam Sapiens dan +5 poin —
Sari: 15 poin [+5 poin]
[Pinjam Sapiens]
• Laskar Pelangi [Batal]
• Sapiens [Batal]

— Setelah batal yang pertama —
Sari: 15 poin [+5 poin]
[Pinjam Sapiens]
• Sapiens [Batal]
```

React tahu state berubah dengan membandingkan **apakah objeknya berbeda** (`lama === baru`). `daftar.push(x)`
mengubah isi array yang sama, jadi bagi React tidak ada yang berubah dan tampilan tidak diperbarui.

| Ingin | Jangan (mengubah) | Pakai (membuat baru) |
|---|---|---|
| Tambah ke array | `push` | `[...lama, baru]` |
| Hapus dari array | `splice` | `lama.filter(...)` |
| Ubah satu elemen | `lama[i] = x` | `lama.map((e) => e.id === id ? { ...e, stok: 0 } : e)` |
| Ubah properti objek | `obj.poin = 5` | `{ ...obj, poin: 5 }` |
| Urutkan | `sort` | `lama.toSorted(...)` |

(`map` dan `key` di contoh dibahas lengkap di bab 4.)

## 3.4 Event

| Prop | Kapan |
|---|---|
| `onClick` | Diklik (juga Enter/Spasi pada `<button>`) |
| `onChange` | Isi input berubah, **setiap ketikan** (bab 5) |
| `onSubmit` | Form dikirim (bab 5) |
| `onKeyDown`, `onFocus`, `onBlur`, `onMouseEnter` | Seperti di Kelas JavaScript bab 10, dengan nama *camelCase* |

Fungsi event menerima objek event: `onClick={(e) => console.log(e.target)}`.

## Kesalahan umum

- `onClick={tambah()}`: dijalankan saat render. Kalau isinya mengubah state, terjadi render tanpa henti
  ("Too many re-renders").
- Variabel biasa untuk data yang berubah.
- Mengubah array atau objek state langsung (`push`, `obj.x = ...`).
- Mengharapkan nilai state langsung berubah setelah `setX`: `setN(5); console.log(n)` masih mencetak nilai
  lama. Nilai baru baru terlihat di render berikutnya.
- `useState` di dalam `if` atau perulangan. Hook harus dipanggil di tingkat atas komponen, selalu dalam
  urutan yang sama.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.jsx`). Jalankan dari folder `lessons/05-frontend/react`:

```bash
npm run uji -- bab-03-state-dan-event/latihan/
```

Untuk melihat komponenmu di browser, jalankan `npm run dev` lalu pilih filenya di galeri. Kerjakan sampai semua uji lulus. Jangan ubah file `.test.jsx`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Kenapa variabel biasa tidak bisa

File: [`latihan/00-pemanasan.jsx`](latihan/00-pemanasan.jsx)

Buat penghitung dengan `let jumlah = 0` dan `onClick={() => { jumlah++; console.log(jumlah); }}`. Buka di galeri dan Console. Angka di Console naik, di layar tidak. Jelaskan kenapa di `jawaban.md`.

**Selesai kalau:**
- [ ] Bisa menjelaskan dua alasan: tidak ada render ulang, dan variabel dibuat ulang setiap render.

### Level 1: Pengatur stok

File: [`latihan/01-stok.jsx`](latihan/01-stok.jsx), [`latihan/01-stok.test.jsx`](latihan/01-stok.test.jsx)

Komponen menampilkan `Stok: 3` dengan tombol `−` dan `+`. Stok tidak boleh di bawah 0 atau di atas 10: tombol yang tidak bisa dipakai di-`disabled`. Stok awal dari props `awal` (bawaan 3).

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Tombol suka yang aksesibel

File: [`latihan/02-suka.jsx`](latihan/02-suka.jsx), [`latihan/02-suka.test.jsx`](latihan/02-suka.test.jsx)

Tombol `Suka` yang bisa ditekan untuk menyukai dan ditekan lagi untuk membatalkan. Atribut `aria-pressed` harus `true`/`false` sesuai keadaan (pembaca layar membacanya sebagai tombol on/off). Di sebelahnya teks `12 orang menyukai` (angka awal dari props `jumlahAwal`, bawaan 12) yang bertambah/berkurang 1. Tambahkan tombol `Suka 3x (uji)` yang memanggil fungsi suka/batal **tiga kali berturut-turut** dalam satu klik: hasilnya harus sama dengan menekan tiga kali (dari belum suka → suka). Pikirkan kenapa ini sulit.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Daftar pinjam dengan aturan

File: [`latihan/03-daftar-pinjam.jsx`](latihan/03-daftar-pinjam.jsx), [`latihan/03-daftar-pinjam.test.jsx`](latihan/03-daftar-pinjam.test.jsx)

Tampilkan 4 buku dari `PILIHAN`, masing-masing dengan tombol `Pinjam <judul>`. Buku yang dipinjam masuk ke daftar (`<ul>` dengan label `aria-label="Daftar pinjam"`), masing-masing dengan tombol `Batal <judul>`. Aturan: maksimal 3 buku; buku yang sama tidak bisa dua kali (tombol pinjamnya `disabled`); saat daftar penuh, semua tombol pinjam `disabled` dan muncul pesan `Daftar penuh (maksimal 3 buku)` dengan `role="status"`; daftar kosong menampilkan `Belum ada buku dipilih`. State tidak boleh diubah langsung.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- `const [nilai, setNilai] = useState(awal)`. Mengubah state memicu render ulang.
- Nilai baru dari nilai lama → `setNilai((lama) => ...)`.
- Objek dan array di state: selalu buat yang baru.
- Event: berikan fungsinya, jangan memanggilnya.

Berikutnya: [Bab 4. Daftar dan kondisi](../bab-04-daftar-dan-kondisi/materi.md)
