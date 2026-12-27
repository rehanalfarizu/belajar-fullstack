# Bab 03 · Memeriksa data di pintu masuk

**Setelah bab ini kamu bisa** menolak data yang salah sebelum data itu dipakai atau
disimpan.

## Masalahnya

Formulir di browser sudah membatasi jumlah pesanan 1 sampai 10. Namun, orang bisa
mengirim permintaan langsung ke server tanpa membuka formulirmu. Pemeriksaan di browser
membantu pengguna. **Keputusan ada di server.**

## Gambaran

```text
teks mentah ─► ukuran wajar? ─► JSON sah? ─► bentuk benar? ─► nilai benar? ─► dipakai
                   │ tidak         │ tidak       │ tidak          │ tidak
                   ▼               ▼             ▼                ▼
                  413             400           400              400
```

Setiap langkah boleh menganggap langkah sebelumnya sudah lulus.

## Istilah

| Istilah | Arti sederhana |
|---|---|
| Validasi | Memeriksa apakah data sesuai aturan |
| *Allowlist* | Daftar yang boleh. Selain itu ditolak |
| *Denylist* | Daftar yang dilarang. Selain itu diterima |
| Byte | Satuan ukuran data. Huruf `a` 1 byte, `é` 2 byte dalam UTF-8 |

Pilih **allowlist**. Daftar larangan selalu ketinggalan dari cara baru yang belum kamu
pikirkan.

## Contoh lengkap

```js
// Aturan: jumlah pesanan harus bilangan bulat 1 sampai 10.
function parseOrder(body) {
  if (!Number.isInteger(body.amount)) return { ok: false, error: "AMOUNT_TYPE" };
  if (body.amount < 1 || body.amount > 10) return { ok: false, error: "AMOUNT_RANGE" };
  return { ok: true, value: { amount: body.amount } };
}

console.log(parseOrder({ amount: 2 }));
console.log(parseOrder({ amount: "2" }));
console.log(parseOrder({ amount: -5 }));
console.log(parseOrder({ amount: 3, price: 0 }));
```

Hasilnya:

```text
{ ok: true, value: { amount: 2 } }
{ ok: false, error: 'AMOUNT_TYPE' }
{ ok: false, error: 'AMOUNT_RANGE' }
{ ok: true, value: { amount: 3 } }
```

Baris terakhir penting. Pengirim menyelipkan `price: 0`, tetapi hasilnya hanya memuat
`amount`. Kita **menyalin yang dikenal**, bukan meneruskan seluruh `body`.

## Kesalahan yang sering terjadi

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| Pengguna bisa mengubah `role` miliknya | `body` disimpan utuh | Salin properti satu per satu |
| `NaN` lolos | Hanya memeriksa `typeof x === "number"` | Pakai `Number.isFinite(x)` |
| `null` membuat program berhenti | `typeof null` adalah `"object"` | Periksa `body === null` |
| Server lambat karena satu permintaan | Ukuran tidak dibatasi | Tolak sebelum `JSON.parse` |

Validasi tidak menggantikan bab 04 dan 05. Nama `O'Neil` sah, tetapi tetap berbahaya
kalau ditempel langsung ke SQL.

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
| 1. Kembalikan `body` utuh sebagai `value` | Apa yang ikut lolos di baris terakhir? |
| 2. Ganti `!Number.isInteger(body.amount)` menjadi `typeof body.amount !== "number"`, lalu ganti `amount: 2 }` menjadi `amount: 2.5 }` | Apakah 2,5 diterima? |
| 3. Ganti `{ amount: 2 }` menjadi `null` | Pesan apa yang muncul? |

<details>
<summary>Hasil percobaan</summary>

1. `price: 0` ikut lolos. Kalau disimpan, pembeli menentukan harganya sendiri.
2. Ya. Tipenya angka dan berada di dalam rentang, padahal pesanan harus bulat.
3. Program berhenti dengan `TypeError` karena `null` tidak punya properti `amount`.

</details>

Terakhir, buat satu percobaanmu sendiri dan catat apa yang kamu pelajari.

## Cek paham

Mengapa ukuran diperiksa sebelum `JSON.parse`, bukan sesudahnya?

<details>
<summary>Jawaban</summary>

Mengurai teks besar memakan memori dan waktu. Kalau diperiksa sesudahnya, server sudah
telanjur mengerjakan bagian yang mahal.

</details>

Lanjut ke [latihan](latihan.md).
