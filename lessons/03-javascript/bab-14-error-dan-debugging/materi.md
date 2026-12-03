# Bab 14. Error dan Debugging

> Prasyarat: [Bab 13](../bab-13-asynchronous-dan-fetch/materi.md). Kode contoh di folder [`contoh/`](contoh/), file latihan di
> [`latihan/`](latihan/).

Galat (*error*) menandai bahwa program mengalami masalah saat membaca atau
menjalankan kode. Bug adalah cacat pada program yang bisa membuatnya gagal atau
menghasilkan keluaran yang salah. Dalam bab ini kamu belajar memberi pesan yang
jelas saat program gagal, lalu melakukan *debugging*, yaitu menelusuri penyebab
masalah dan menguji perbaikannya.

## 14.1 `throw`, `try`, `catch`, `finally`

Kode: `contoh/01-throw-catch.js`

```js
function pinjamBuku(stok, jumlah) {
  if (!Number.isInteger(jumlah) || jumlah < 1) {
    throw new Error("Jumlah harus bilangan bulat positif");
  }
  if (jumlah > stok) {
    throw new Error(`Stok hanya ${stok}, tidak bisa meminjam ${jumlah}`);
  }
  return stok - jumlah;
}

for (const jumlah of [2, 5, -1]) {
  try {
    const sisa = pinjamBuku(3, jumlah);
    console.log(`Pinjam ${jumlah}: sisa ${sisa}`);
  } catch (error) {
    console.log(`Pinjam ${jumlah}: GAGAL - ${error.message}`);
  } finally {
    console.log("  (selesai memproses)");
  }
}
```

### Hasilnya

```
Pinjam 2: sisa 1
  (selesai memproses)
Pinjam 5: GAGAL - Stok hanya 3, tidak bisa meminjam 5
  (selesai memproses)
Pinjam -1: GAGAL - Jumlah harus bilangan bulat positif
  (selesai memproses)
```

| Kode | Arti |
|---|---|
| `throw new Error("pesan")` | Hentikan fungsi dan "lempar" error ke pemanggil |
| `try { ... }` | Jalankan kode yang mungkin gagal |
| `catch (error) { ... }` | Tangkap error. `error.message` berisi pesannya. |
| `finally { ... }` | Selalu dijalankan, berhasil atau gagal. Cocok untuk merapikan (misalnya menyembunyikan "Memuat..."). |

**Kapan melempar error:** saat fungsi menerima masukan yang tidak masuk akal dan tidak bisa melanjutkan.
Lebih baik gagal keras dengan pesan jelas di awal, daripada diam-diam menghasilkan angka salah yang baru
ketahuan minggu depan.

**Kapan menangkap:** di tempat yang tahu harus berbuat apa, biasanya dekat tampilan (tampilkan pesan ke
pengguna). Jangan menangkap lalu mendiamkan: `catch {}` kosong menyembunyikan bug.

## 14.2 Jenis error yang sering muncul

Kode: `contoh/02-jenis-error.js`

```js
const percobaan = [
  () => null.judul,
  () => belumAda + 1,
  () => JSON.parse("{rusak"),
  () => [].reduce((a, b) => a + b),
];

for (const coba of percobaan) {
  try {
    coba();
  } catch (error) {
    console.log(`${error.name}: ${error.message}`);
  }
}
```

### Hasilnya

```
TypeError: Cannot read properties of null (reading 'judul')
ReferenceError: belumAda is not defined
SyntaxError: Expected property name or '}' in JSON at position 1 (line 1 column 2)
TypeError: Reduce of empty array with no initial value
```

| Error | Biasanya berarti |
|---|---|
| `TypeError: Cannot read properties of null` | Mengambil properti dari sesuatu yang `null`/`undefined`. Sering: `querySelector` tidak menemukan elemen, atau data belum dimuat. |
| `ReferenceError: x is not defined` | Salah ketik nama variabel, atau variabel di luar scope (bab 5) |
| `SyntaxError` | Kode atau JSON yang tidak bisa dibaca |
| `TypeError: ... is not a function` | Salah ketik nama fungsi, atau memanggil sesuatu yang bukan fungsi |

## 14.3 Debugging sistematis

Kode: `contoh/03-bug.js`

```js
// Ada bug: rata-rata nilai seharusnya 80
function rataRata(nilai) {
  let total = 0;
  for (let i = 1; i < nilai.length; i++) {
    total += nilai[i];
  }
  return total / nilai.length;
}

const nilai = [70, 80, 90];
console.log("rata-rata:", rataRata(nilai));
```

### Hasilnya

```
rata-rata: 56.666666666666664
```

Seharusnya 80. Jangan langsung mengubah kode. Ikuti langkah ini:

1. **Ulangi bug dengan kasus terkecil.** `rataRata([10])` menghasilkan 0, harusnya 10. Kasus kecil lebih
   mudah ditelusuri.
2. **Tulis dua dugaan** sebelum menyentuh kode. Misalnya: (a) pembaginya salah, (b) ada nilai yang tidak
   ikut dijumlah.
3. **Uji dugaan dengan bukti**, bukan perasaan:
   - `console.log(i, nilai[i], total)` di dalam perulangan, atau
   - **breakpoint**: di DevTools → Sources (atau VS Code → Run and Debug), klik nomor baris, jalankan, lalu
     maju baris demi baris dan lihat nilai setiap variabel. Bisa juga menulis `debugger;` di kode.
4. Hasil log: baris pertama yang tercetak adalah `i = 1`. Nilai indeks 0 tidak pernah dijumlah. Dugaan (b)
   benar.
5. **Perbaiki satu hal**, lalu uji ulang semua kasus: `let i = 0`.
6. **Catat** di jurnal: gejala, penyebab, cara menemukan. Bug yang sama hampir pasti datang lagi.

## Kesalahan umum

- Mengubah kode secara acak sampai "kebetulan jalan", tanpa tahu penyebabnya.
- `catch {}` kosong.
- Melempar teks (`throw "salah"`) bukan `new Error(...)`, sehingga tidak ada keterangan baris.
- Menghapus semua `console.log` debugging lalu lupa menulis pelajarannya.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

- File `.js` tanpa pasangan `.html` dijalankan dengan Node dari folder repo, misalnya `node lessons/03-javascript/bab-14-error-dan-debugging/latihan/01-....js`. Di bagian bawah file ada **uji otomatis**: kerjakan sampai semua baris menampilkan `LULUS`. Jangan ubah bagian uji.
- File `.html` dibuka dengan **Open with Live Server**, dan JavaScript-nya ditulis di file `.js` dengan nama yang sama.
- Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang dan perbaiki

File: [`latihan/00-pemanasan.js`](latihan/00-pemanasan.js)

Ketik ulang `contoh/03-bug.js`. Pasang breakpoint di VS Code (Run and Debug → Node.js) di baris `total += nilai[i]`, lalu maju baris demi baris sampai menemukan bug-nya sendiri.

**Selesai kalau:**
- [ ] Bug ditemukan dengan breakpoint, bukan hanya dengan membaca materi.

### Level 1: Lempar error yang jelas

File: [`latihan/01-validasi.js`](latihan/01-validasi.js)

Lengkapi `bagiRata(total, orang)` yang membagi tagihan. Lempar `Error` dengan pesan persis `"Jumlah orang harus bilangan bulat positif"` kalau `orang` bukan bilangan bulat ≥ 1, dan `"Total tidak boleh negatif"` kalau total < 0. Hasil dibulatkan **ke atas** (`Math.ceil`).

Jalankan: `node lessons/03-javascript/bab-14-error-dan-debugging/latihan/01-validasi.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 2: Tiga bug

File: [`latihan/02-tiga-bug.js`](latihan/02-tiga-bug.js)

Fungsi `laporan` di bawah punya **tiga** bug. Untuk setiap bug, tulis di `jawaban.md`: gejala (uji mana yang gagal), dua dugaan, bukti (log/breakpoint), dan perbaikan. Perbaiki satu per satu.

Jalankan: `node lessons/03-javascript/bab-14-error-dan-debugging/latihan/02-tiga-bug.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 3: Memproses data yang kotor

File: [`latihan/03-data-kotor.js`](latihan/03-data-kotor.js)

Data dari "sistem lama" berisi baris teks `"nama;nominal"`, dan sebagian rusak. Lengkapi `proses(baris)` yang mengembalikan `{ valid: [...], ditolak: [...] }`. Baris valid menjadi objek `{ nama, nominal }` (nama di-trim, nominal number bulat > 0). Baris rusak masuk `ditolak` sebagai `{ baris: nomorBaris, alasan }` (nomor mulai dari 1). Satu baris rusak **tidak boleh** menghentikan baris lain. Alasan yang diuji: `"format salah"`, `"nama kosong"`, `"nominal tidak valid"`.

Jalankan: `node lessons/03-javascript/bab-14-error-dan-debugging/latihan/03-data-kotor.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

## Ringkasan

- `throw new Error` untuk masukan yang tidak masuk akal, `try`/`catch` di tempat yang tahu harus berbuat apa.
- Baca nama dan pesan error, lalu baris yang ditunjuk.
- Debugging: kasus terkecil → dua dugaan → bukti (log atau breakpoint) → perbaiki satu hal → catat.

Berikutnya: [Bab 15. Modul dan class](../bab-15-modul-dan-class/materi.md)
