# Bab 12. JSON dan localStorage

> Prasyarat: [Bab 11](../bab-11-form/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Sejauh ini semua data hilang saat halaman dimuat ulang. Bab ini menyimpannya di browser, dan memperkenalkan
**JSON**, format yang juga dipakai untuk berkirim data dengan server (bab 13 dan Kelas Node).

## 12.1 JSON

Kode: `contoh/01-json.js`

```js
const buku = { judul: "Sapiens", stok: 2, tag: ["sejarah", "sains"], dipinjam: null };

const teks = JSON.stringify(buku);
console.log(teks);
console.log(typeof teks);

const kembali = JSON.parse(teks);
console.log(kembali.tag[1]);

console.log(JSON.stringify({ tanggal: new Date(2026, 10, 26), fungsi: () => 1 }));

try {
  JSON.parse("{judul: 'salah'}");
} catch (error) {
  console.log("Gagal:", error.name);
}
```

### Hasilnya

```
{"judul":"Sapiens","stok":2,"tag":["sejarah","sains"],"dipinjam":null}
string
sains
{"tanggal":"2026-11-25T17:00:00.000Z"}
Gagal: SyntaxError
```

| Kode | Arti |
|---|---|
| `JSON.stringify(nilai)` | Ubah objek/array menjadi **teks** JSON |
| `JSON.parse(teks)` | Kebalikannya: teks JSON menjadi objek/array |

Aturan JSON lebih ketat dari objek JavaScript: nama properti wajib dalam tanda kutip **dua**, tidak ada
komentar, tidak ada koma di akhir. Tanggal berubah menjadi teks dalam waktu UTC, dan fungsi hilang (baris ke-4 hasil). Hasil di atas dibuat di
komputer berzona WIB: tengah malam 26 November WIB adalah pukul 17.00 tanggal 25 dalam UTC.
`JSON.parse` pada teks yang tidak valid melempar error, jadi bungkus dengan `try`/`catch` (bab 14).

## 12.2 Menyimpan di `localStorage`

Kode: `contoh/02-simpan.html` dan `contoh/02-simpan.js`

```js
const KUNCI = "perpus-catatan";

function muat() {
  try {
    const teks = localStorage.getItem(KUNCI);
    return teks ? JSON.parse(teks) : [];
  } catch {
    return [];                 // data rusak atau localStorage tidak bisa dipakai
  }
}

function simpan(data) {
  try {
    localStorage.setItem(KUNCI, JSON.stringify(data));
  } catch {
    // mode privat atau penyimpanan penuh: aplikasi tetap jalan tanpa menyimpan
  }
}

let catatan = muat();

function render() {
  const ul = document.querySelector("#daftar");
  ul.replaceChildren();
  for (const c of catatan) {
    const li = document.createElement("li");
    li.textContent = c;
    ul.append(li);
  }
}

document.querySelector("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = e.target.elements.catatan;
  catatan.push(input.value.trim());
  simpan(catatan);
  input.value = "";
  render();
});

document.querySelector("#hapus-semua").addEventListener("click", () => {
  catatan = [];
  simpan(catatan);
  render();
});

render();
```

### Penjelasan kode

| Kode | Arti |
|---|---|
| `localStorage.setItem(kunci, teks)` | Simpan teks. Hanya bisa **teks**, jadi objek di-`stringify` dulu. |
| `localStorage.getItem(kunci)` | Ambil teks, atau `null` kalau belum ada |
| `KUNCI = "perpus-catatan"` | Nama kunci yang unik, supaya tidak bentrok dengan halaman lain di alamat yang sama |
| `try { ... } catch { ... }` | Kalau data rusak atau penyimpanan tidak bisa dipakai, aplikasi tetap jalan |

Pola lengkapnya: **muat** saat mulai → ubah data → **simpan** → render.

### Hasilnya (dari percobaan)

Tambah dua catatan, muat ulang halaman: kedua catatan masih ada. Di DevTools → **Application** →
Local Storage, terlihat kunci `perpus-catatan` berisi `["...","..."]`.

### Batasan `localStorage`

- Hanya di browser dan perangkat itu. Buka di HP, datanya tidak ada.
- Bisa dihapus pengguna kapan saja, dan kosong di mode privat.
- Kapasitas sekitar 5 MB.
- Bisa dibaca oleh JavaScript mana pun di halaman itu. **Jangan simpan** kata sandi atau token login.

Untuk data yang harus aman dan bisa dibuka dari mana saja, dipakai server dan database (Kelas Node).

## Kesalahan umum

- `localStorage.setItem("data", objek)` tanpa `stringify`: tersimpan sebagai `"[object Object]"`.
- `JSON.parse` tanpa `try`/`catch`: satu data rusak membuat seluruh halaman gagal.
- Lupa `getItem` mengembalikan `null` saat pertama kali.
- Menyimpan data rahasia di `localStorage`.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

- File `.js` tanpa pasangan `.html` dijalankan dengan Node dari folder repo, misalnya `node level-1-dasar-web/kelas-javascript/bab-12-json-dan-localstorage/latihan/01-....js`. Di bagian bawah file ada **uji otomatis**: kerjakan sampai semua baris menampilkan `LULUS`. Jangan ubah bagian uji.
- File `.html` dibuka dengan **Open with Live Server**, dan JavaScript-nya ditulis di file `.js` dengan nama yang sama.
- Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Buat ulang `contoh/02-simpan.html` dan `.js` di `latihan/` (`00-pemanasan.html`, `00-pemanasan.js`). Lalu di DevTools → Application, ubah isi kunci menjadi `rusak[` dan muat ulang. Apa yang terjadi?

**Selesai kalau:**
- [ ] Halaman tetap jalan dengan daftar kosong saat datanya rusak.

### Level 1: Simpan dan muat dengan aman

File: [`latihan/01-penyimpan.js`](latihan/01-penyimpan.js)

Node tidak punya `localStorage`, jadi uji di bawah memberi objek pengganti `gudang` dengan method `getItem` dan `setItem` yang sama. Lengkapi `simpanData(gudang, kunci, data)` dan `muatData(gudang, kunci, bawaan)` yang mengembalikan `bawaan` kalau kunci belum ada **atau** datanya rusak. Fungsi yang menerima "gudang" sebagai parameter seperti ini mudah diuji.

Jalankan: `node level-1-dasar-web/kelas-javascript/bab-12-json-dan-localstorage/latihan/01-penyimpan.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 2: Daftar bacaan tersimpan

File: [`latihan/02-bacaan.html`](latihan/02-bacaan.html) dan [`latihan/02-bacaan.js`](latihan/02-bacaan.js)

Daftar bacaan pribadi: tambah judul lewat form, setiap judul punya checkbox "sudah dibaca" dan tombol "Hapus". Data berupa array objek `{ id, judul, selesai }` yang tersimpan di `localStorage`. Pakai delegasi event untuk checkbox dan tombol, dan `crypto.randomUUID()` untuk `id`. Tampilkan "3 dari 5 selesai".

**Selesai kalau:**
- [ ] Setelah dimuat ulang, judul dan status centang tetap.
- [ ] Hapus dan centang bekerja lewat delegasi.
- [ ] Ringkasan jumlah selesai benar.

### Level 3: Ekspor dan impor

File: [`latihan/03-ekspor.html`](latihan/03-ekspor.html) dan [`latihan/03-ekspor.js`](latihan/03-ekspor.js)

Kembangkan Level 2 dengan tombol "Ekspor" yang menampilkan seluruh data sebagai teks JSON rapi (`JSON.stringify(data, null, 2)`) di sebuah `textarea`, dan tombol "Impor" yang membaca JSON dari `textarea` itu dan mengganti data. Impor harus **menolak** teks yang bukan JSON valid, bukan array, atau berisi objek tanpa `judul` bertipe string, dengan pesan yang jelas, tanpa merusak data yang ada.

**Selesai kalau:**
- [ ] Ekspor lalu impor menghasilkan data yang sama.
- [ ] Tiga jenis masukan salah ditolak dengan pesan berbeda.
- [ ] Data lama utuh setelah impor yang gagal.

## Ringkasan

- `JSON.stringify` dan `JSON.parse`. JSON = teks dengan aturan ketat.
- `localStorage` hanya menyimpan teks: muat → ubah → simpan → render, dengan `try`/`catch`.
- Hanya untuk data ringan yang tidak rahasia.

Berikutnya: [Bab 13. Asynchronous dan fetch](../bab-13-asynchronous-dan-fetch/materi.md)
