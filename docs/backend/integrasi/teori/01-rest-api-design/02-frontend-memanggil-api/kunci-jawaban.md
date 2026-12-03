# Kunci Jawaban: Frontend Memanggil API

Perilaku `fetch`, `axios`, dan `express.json()` di bawah sudah dicek dengan Node 22, Express 4,
dan axios 1.

---

## Soal 1

Tanpa header, `fetch` mengirim body bertipe `text/plain;charset=UTF-8`. `express.json()` hanya
membaca `application/json`, jadi body diabaikan dan `req.body.bukuId` kosong.

```js
await fetch("http://localhost:4000/api/v1/ulasan", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ bukuId: 3, bintang: 5 }),
});
```

## Soal 2

- A: `A berhasil 404`. `fetch` tidak melempar error untuk status 4xx/5xx.
- B: `B gagal Ulasan tidak ditemukan`. Axios melempar error, dan body dari server ada di
  `e.response.data`.

## Soal 3

`fetch` melempar `TypeError` karena tidak bisa terhubung. Blok `catch` di `request()` mengubahnya
menjadi `ApiError` dengan `status` 0, `kode` `"JARINGAN"`, dan `message`
`"Tidak bisa terhubung ke server"`.

## Soal 4

Contoh masalah:

1. Alamat `localhost:4000` tidak ada di server production. Ke-30 file harus diubah satu per satu,
   dan pasti ada yang terlewat.
2. Setiap komponen menangani error dan header dengan caranya sendiri, sehingga perubahan seperti
   menambah `credentials: "include"` atau token juga harus dilakukan di 30 tempat.

Modul klien API menyimpan alamat (dari `VITE_API_URL`), header, cookie, dan penanganan error di
satu tempat. Satu perubahan berlaku untuk semua komponen.

## Soal 5

Yang tampil adalah `Request failed with status code 409`, pesan teknis dari axios.

```js
try {
  await api.post("/daftar", data);
} catch (err) {
  if (err.response) {
    setPesan(err.response.data?.error?.pesan ?? "Pendaftaran gagal, coba lagi");
  } else {
    setPesan("Tidak bisa terhubung ke server");
  }
}
```

Lebih baik lagi, ubah error axios ke bentuk yang rapi di interceptor response, supaya komponen
tidak perlu tahu detail `err.response`.

## Soal 6

a. **Salah.** `fetch` hanya gagal kalau tidak ada jawaban sama sekali (misalnya server mati).
b. **Benar.** Header `Content-Type: application/json` juga dipasang otomatis.
c. **Salah.** Nilai `VITE_` ditanam ke file JavaScript hasil build dan bisa dibaca siapa pun.
d. **Benar.** Itu salah satu kegunaan utamanya.
e. **Benar.** Sebaliknya, cookie dari jawaban server juga tidak disimpan tanpa opsi itu.
