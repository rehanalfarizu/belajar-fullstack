# Bab 13. Asynchronous dan fetch

> Prasyarat: [Bab 12](../bab-12-json-dan-localstorage/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Sebagian pekerjaan butuh waktu: mengambil data dari server, membaca file, menunggu timer. JavaScript tidak
berhenti menunggu, ia lanjut mengerjakan yang lain dan kembali saat hasilnya siap. Ini disebut
**asynchronous**, dan menjadi dasar semua aplikasi yang berbicara dengan server.

## 13.1 Kode tidak selalu berjalan berurutan

Kode: `contoh/01-urutan.js`

```js
console.log("1. pesan kopi");

setTimeout(() => {
  console.log("3. kopi jadi (setelah 1 detik)");
}, 1000);

console.log("2. sambil menunggu, baca buku");
```

### Hasilnya

```
1. pesan kopi
2. sambil menunggu, baca buku
3. kopi jadi (setelah 1 detik)
```

`setTimeout(fungsi, ms)` menjadwalkan fungsi untuk nanti, lalu JavaScript **langsung lanjut** ke baris
berikutnya. Seperti memesan kopi: kamu tidak berdiri diam di kasir, kamu duduk membaca buku, dan
dipanggil saat kopinya jadi.

## 13.2 Promise dan `async`/`await`

Kode: `contoh/02-promise.js`

```js
function ambilBuku(id) {
  return new Promise((berhasil, gagal) => {
    setTimeout(() => {
      if (id === 1) {
        berhasil({ id: 1, judul: "Laskar Pelangi" });
      } else {
        gagal(new Error(`Buku ${id} tidak ditemukan`));
      }
    }, 300);
  });
}

// cara 1: then / catch
ambilBuku(1)
  .then((buku) => console.log("then:", buku.judul))
  .catch((error) => console.log("catch:", error.message));

// cara 2: async / await (lebih mudah dibaca)
async function tampilkan(id) {
  try {
    const buku = await ambilBuku(id);
    console.log("await:", buku.judul);
  } catch (error) {
    console.log("await gagal:", error.message);
  }
}

tampilkan(1);
tampilkan(99);
```

### Hasilnya

```
then: Laskar Pelangi
await: Laskar Pelangi
await gagal: Buku 99 tidak ditemukan
```

| Kode | Arti |
|---|---|
| `new Promise((berhasil, gagal) => ...)` | "Janji" akan ada hasil nanti: berhasil dengan nilai, atau gagal dengan error |
| `.then(fn)` / `.catch(fn)` | Jalankan `fn` saat janji berhasil / gagal |
| `async function` | Fungsi yang boleh memakai `await`. Selalu mengembalikan Promise. |
| `await janji` | Tunggu hasilnya **di dalam fungsi ini saja**, tanpa menghentikan program lain |
| `try`/`catch` di sekitar `await` | Menangkap janji yang gagal |

Kenapa urutan hasilnya begitu: ketiga pemanggilan dimulai hampir bersamaan, masing-masing menunggu 300 ms,
lalu selesai sesuai urutan dimulainya. Kamu jarang membuat Promise sendiri. Yang sering adalah **memakai**
Promise dari `fetch`, dan cara termudah adalah `async`/`await`.

## 13.3 `fetch`: mengambil data

Kode: `contoh/03-fetch.html`, `contoh/03-fetch.js`, dan `contoh/buku.json`

```js
async function muatKatalog(url) {
  const status = document.querySelector("#status");
  const ul = document.querySelector("#daftar");
  ul.replaceChildren();
  status.textContent = "Memuat...";                          // 1. memuat

  try {
    const respons = await fetch(url);
    if (!respons.ok) {
      throw new Error(`Server menjawab ${respons.status}`);
    }
    const data = await respons.json();

    if (data.length === 0) {
      status.textContent = "Belum ada buku.";                // 2. kosong
      return;
    }
    for (const buku of data) {
      const li = document.createElement("li");
      li.textContent = `${buku.judul} (${buku.penulis})`;
      ul.append(li);
    }
    status.textContent = `${data.length} buku dimuat.`;      // 3. berhasil
  } catch (error) {
    status.textContent = `Gagal memuat: ${error.message}`;   // 4. error
  }
}

document.querySelector("#muat").addEventListener("click", () => muatKatalog("buku.json"));
document.querySelector("#muat-salah").addEventListener("click", () => muatKatalog("tidak-ada.json"));
```

```json
[
  { "id": 1, "judul": "Laskar Pelangi", "penulis": "Andrea Hirata" },
  { "id": 2, "judul": "Bumi Manusia", "penulis": "Pramoedya Ananta Toer" },
  { "id": 3, "judul": "Sapiens", "penulis": "Yuval Noah Harari" }
]
```

### Penjelasan kode

| Kode | Arti |
|---|---|
| `await fetch(url)` | Minta data. Hasilnya objek **respons**, belum isinya. |
| `respons.ok` | `true` kalau status 200–299. **`fetch` tidak menganggap 404 atau 500 sebagai error**, jadi wajib dicek sendiri. |
| `throw new Error(...)` | Lempar error supaya ditangkap `catch` di bawah (bab 14) |
| `await respons.json()` | Baca isi respons sebagai JSON |

### Empat keadaan

Setiap tampilan yang mengambil data harus menangani empat keadaan. Ini juga yang dinilai di proyek dan di
tes teknis:

| Keadaan | Di contoh |
|---|---|
| Memuat | "Memuat..." |
| Error | "Gagal memuat: ..." |
| Kosong | "Belum ada buku." |
| Berhasil | daftar buku |

### Hasilnya (dari percobaan, dibuka dengan Live Server)

- "Muat katalog": tiga buku tampil, status "3 buku dimuat."
- "Muat dari alamat salah": status "Gagal memuat: Server menjawab 404".
- Dibuka dengan klik dua kali (`file:///`), `fetch` ditolak browser dan muncul "Gagal memuat: Failed to
  fetch". Inilah alasan selalu memakai Live Server.

DevTools → **Network** menampilkan setiap permintaan, statusnya, dan isinya. Ini alat utama saat data
"tidak muncul".

## Kesalahan umum

- Lupa `await`, lalu yang dicetak `Promise { <pending> }`.
- Memakai `await` di luar fungsi `async` (di file biasa: `SyntaxError`).
- Tidak mengecek `respons.ok`.
- Hanya menangani keadaan berhasil.
- Memakai hasil sebelum datanya datang: kode di bawah `fetch` tanpa `await` berjalan **sebelum** data ada.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

- File `.js` tanpa pasangan `.html` dijalankan dengan Node dari folder repo, misalnya `node level-1-dasar-web/kelas-javascript/bab-13-asynchronous-dan-fetch/latihan/01-....js`. Di bagian bawah file ada **uji otomatis**: kerjakan sampai semua baris menampilkan `LULUS`. Jangan ubah bagian uji.
- File `.html` dibuka dengan **Open with Live Server**, dan JavaScript-nya ditulis di file `.js` dengan nama yang sama.
- Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.js`](latihan/00-pemanasan.js)

Ketik ulang `contoh/02-promise.js`. Tukar urutan `tampilkan(1)` dan `tampilkan(99)`, tebak urutan hasilnya, lalu buktikan.

**Selesai kalau:**
- [ ] Tebakan urutan dibuktikan.

### Level 1: Tebak urutan

File: [`latihan/01-urutan.js`](latihan/01-urutan.js)

Fungsi `jalankan` di bawah mencatat ke array `log`. **Tanpa menjalankan**, isi array `tebakan` dengan urutan yang kamu kira, lalu jalankan. Tulis di `jawaban.md` kenapa urutannya begitu.

Jalankan: `node level-1-dasar-web/kelas-javascript/bab-13-asynchronous-dan-fetch/latihan/01-urutan.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 2: Ambil dengan batas waktu dan coba ulang

File: [`latihan/02-coba-ulang.js`](latihan/02-coba-ulang.js)

Lengkapi `cobaUlang(tugas, kali)`: jalankan fungsi async `tugas()`. Kalau gagal, coba lagi sampai `kali` kali total. Kalau semua gagal, lempar error terakhir. Kalau berhasil, kembalikan hasilnya. Lalu `tunggu(ms)` yang mengembalikan Promise yang selesai setelah `ms` milidetik.

Jalankan: `node level-1-dasar-web/kelas-javascript/bab-13-asynchronous-dan-fetch/latihan/02-coba-ulang.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 3: Katalog dari JSON dengan empat keadaan

File: [`latihan/03-katalog.html`](latihan/03-katalog.html) dan [`latihan/03-katalog.js`](latihan/03-katalog.js)

File `buku.json` di folder latihan berisi 8 buku. Buat halaman yang memuat data itu dengan `fetch` saat halaman dibuka, menampilkan **empat keadaan**, dan punya pencarian (bab 10) yang menyaring data yang sudah dimuat tanpa `fetch` ulang. Uji keadaan error dengan mengganti nama file, keadaan kosong dengan membuat `kosong.json` berisi `[]`, dan keadaan memuat dengan DevTools → Network → Throttling "Slow 4G".

**Selesai kalau:**
- [ ] Keempat keadaan terlihat dan diuji.
- [ ] Pencarian tidak memanggil `fetch` lagi (cek tab Network).
- [ ] Tombol "Coba lagi" muncul saat error.

## Ringkasan

- Pekerjaan yang butuh waktu tidak menghentikan program.
- `async`/`await` + `try`/`catch` untuk memakai Promise.
- `fetch` → cek `respons.ok` → `respons.json()`. Tangani empat keadaan.
- DevTools → Network untuk melihat permintaan.

Berikutnya: [Bab 14. Error dan debugging](../bab-14-error-dan-debugging/materi.md)
