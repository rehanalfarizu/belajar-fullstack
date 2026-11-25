# Soal Teori: Performa dan Keamanan Frontend

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: XSS di React

```jsx
<p>{komentar}</p>
<div dangerouslySetInnerHTML={{ __html: komentar }} />
```

`komentar` berisi `<img src=x onerror="...">` dari pengguna. Apa yang terjadi di masing-masing
baris?

## Soal 2: Rahasia di frontend

Proyekmu memakai layanan pembayaran. Temanmu menaruh `VITE_PAYMENT_SECRET_KEY=sk_live_...` di
`.env` frontend, dengan alasan "file `.env` tidak masuk Git, jadi aman". Apakah aman? Jelaskan,
dan tulis cara yang benar.

## Soal 3: Token

Jelaskan perbedaan risiko menyimpan token di `localStorage` dan di cookie `httpOnly`. Kalau
pewawancara bertanya "kenapa kamu menyimpan token di localStorage?", apa jawaban yang jujur?

## Soal 4: Kenapa lambat?

State kata kunci pencarian disimpan di `App`, yang membungkus seluruh aplikasi termasuk tabel
berisi 2.000 baris. Setiap huruf yang diketik terasa lambat. Jelaskan penyebabnya dan dua cara
memperbaikinya.

## Soal 5: memo di mana-mana

Seorang teman membungkus semua komponennya dengan `React.memo` dan semua fungsinya dengan
`useCallback` "supaya cepat". Apa pendapatmu?

## Soal 6: Ukuran unduhan

Sebutkan tiga cara mengurangi ukuran yang harus diunduh pengguna saat membuka aplikasimu.

## Soal 7: Alat ukur

Untuk setiap pertanyaan, alat apa yang kamu pakai?

a. Gambar mana yang paling besar ukurannya?
b. Berapa skor aksesibilitas halaman portofoliomu?
c. Komponen mana yang paling sering digambar ulang saat mengetik?
