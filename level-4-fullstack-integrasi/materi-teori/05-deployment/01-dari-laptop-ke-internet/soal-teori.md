# Soal Teori: Deployment

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Di mana tempatnya?

Aplikasi "Bioskopku" terdiri dari React (Vite), Express, dan PostgreSQL. Untuk setiap bagian,
sebutkan apa yang di-deploy dan contoh layanannya.

## Soal 2: Port

```js
app.listen(5000, () => console.log("jalan di 5000"));
```

Kode ini jalan di laptop, tapi deploy di Render gagal. Kenapa? Perbaiki.

## Soal 3: Variabel frontend

Isi `.env.production` frontend:

```
VITE_API_URL=https://bioskopku-api.onrender.com/api
VITE_JWT_SECRET=kunci-rahasia-bioskop
```

a. Apa masalah baris kedua?
b. Setelah deploy, kamu mengganti `VITE_API_URL` di dashboard Vercel, tapi aplikasi masih memanggil
   alamat lama. Kenapa, dan apa yang harus dilakukan?

## Soal 4: Refresh 404

Halaman `/jadwal` bisa dibuka lewat menu, tapi menampilkan 404 kalau di-refresh atau dibuka lewat
tautan langsung. Jelaskan penyebabnya dan perbaikannya.

## Soal 5: Rahasia sudah ter-commit

Kamu baru sadar `.env` berisi `JWT_SECRET` dan password database sudah ter-commit dan di-push ke
repo publik sebulan lalu. Kamu menghapus file itu dan commit lagi. Apakah masalahnya selesai? Apa
yang harus dilakukan?

## Soal 6: Diagnosis

Untuk setiap gejala, sebutkan penyebab yang paling mungkin:

a. Console browser: `blocked by CORS policy` setelah frontend di-deploy.
b. Log backend: `error: relation "film" does not exist`.
c. Pewawancara bilang aplikasimu "loading lama sekali" saat pertama dibuka, tapi setelah itu cepat.

## Soal 7: Urutan

Kenapa backend sebaiknya di-deploy dan diuji (lewat `/api/health`) **sebelum** frontend?
