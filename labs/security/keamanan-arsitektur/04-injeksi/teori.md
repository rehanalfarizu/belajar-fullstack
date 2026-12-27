# Bab 04 · Memisahkan perintah dari data

**Setelah bab ini kamu bisa** menjelaskan cara injeksi SQL bekerja dan menulis
pencarian database yang tahan terhadapnya.

## Masalahnya

SQL adalah teks perintah. Kalau masukan pengguna ditempel ke teks itu, database tidak
bisa membedakan mana perintahmu dan mana data pengguna.

## Gambaran

```text
DIGABUNG   "... WHERE title = '" + masukan + "'"  ─► database membaca semuanya
                                                     sebagai perintah

DIPISAH    "... WHERE title = ?"   ─► perintah  ┐
           masukan                 ─► data      ┴► tidak pernah tercampur
```

## Istilah

| Istilah | Arti sederhana |
|---|---|
| Injeksi | Data dibaca sebagai perintah |
| *Placeholder* | Tanda `?` sebagai tempat kosong untuk data |
| *Parameterized query* | Perintah dan data dikirim terpisah |

## Contoh lengkap

Tabel ini punya tiga judul. Tidak ada judul yang sama dengan isi `input`.

```js
import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync(":memory:");
db.exec(`
  CREATE TABLE books (title TEXT, secret INTEGER);
  INSERT INTO books VALUES ('Laut', 0), ('Gunung', 0), ('Catatan pribadi', 1);
`);

const input = "x' OR '1'='1";

const unsafeSql = `SELECT title FROM books WHERE title = '${input}'`;
console.log(unsafeSql);
console.log("Digabung :", db.prepare(unsafeSql).all().length, "baris");

const safeSql = "SELECT title FROM books WHERE title = ?";
console.log(safeSql);
console.log("Dipisah  :", db.prepare(safeSql).all(input).length, "baris");
```

Hasilnya:

```text
SELECT title FROM books WHERE title = 'x' OR '1'='1'
Digabung : 3 baris
SELECT title FROM books WHERE title = ?
Dipisah  : 0 baris
```

Pada cara pertama, kutip di dalam `input` menutup teks lebih awal. Sisanya,
`OR '1'='1'`, menjadi syarat baru yang selalu benar. Semua baris keluar, termasuk
catatan pribadi.

## Yang tidak bisa memakai tanda tanya

Tanda tanya hanya untuk **nilai**. Nama tabel, nama kolom, dan arah urutan adalah
bagian dari perintah. Untuk itu, pakai daftar yang boleh:

```js
const columns = new Map([["terbaru", "created_at"], ["judul", "title"]]);
const column = columns.get(input);
if (!column) throw new Error("SORT_INVALID");
```

Nilai yang masuk ke SQL berasal dari kodemu, bukan dari pengguna.

## Kesalahan yang sering terjadi

| Gejala | Penyebab |
|---|---|
| Kutip dihapus dari masukan, `O'Neil` tidak bisa dicari | Membersihkan data, bukan memisahkannya |
| `'?'` tidak menemukan apa pun | Tanda tanya ditulis di dalam kutip, jadi dianggap teks biasa |
| Memakai ORM tetapi tetap rentan | Menempel masukan ke fungsi SQL mentah milik ORM |

Aturan yang sama berlaku di luar SQL. Jangan menempel masukan ke perintah terminal.
Jalankan program dengan daftar argumen terpisah, misalnya `execFile("ping", [host])`,
dan tetap periksa isi `host`.

## Coba utak-atik

Buat berkas `progress/workspace/praktik/coba.mjs` dan salin [contoh](contoh.mjs) di atas
ke dalamnya. Jalankan dari folder utama repo:

```powershell
node progress/workspace/praktik/coba.mjs
```

Ubah **satu baris percobaan** setiap kali. Tulis tebakanmu, jalankan, lalu kembalikan
kodenya sebelum mencoba yang berikutnya.

| Percobaan | Tebak dulu |
|---|---|
| 1. Ganti `input` menjadi `"Laut"` | Apakah kedua cara memberi hasil sama? |
| 2. Tulis tanda tanya di dalam kutip: `title = '?'` | Apa yang terjadi? |
| 3. Ganti `input` menjadi `"O'Neil"` | Cara mana yang gagal? |

<details>
<summary>Hasil percobaan</summary>

1. Ya, masing-masing 1 baris. Karena itu celah ini tidak terlihat saat dicoba dengan data biasa.
2. Muncul galat `column index out of range`. Kutip membuat `?` menjadi teks, jadi tidak ada tempat kosong untuk data.
3. Cara digabung berhenti dengan galat SQL. Nama yang sah pun merusaknya.

</details>

Terakhir, buat satu percobaanmu sendiri dan catat apa yang kamu pelajari.

## Cek paham

Apakah validasi di bab 03 cukup untuk mencegah injeksi SQL?

<details>
<summary>Jawaban</summary>

Tidak. Sebagian data memang boleh memuat kutip, misalnya nama orang atau catatan.
Pemisahan perintah dan data bekerja untuk isi apa pun. Validasi adalah lapisan tambahan.

</details>

Lanjut ke [latihan](latihan.md).
