# Soal Teori: Alur Login Fullstack

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Urutkan alurnya (Pola A)

Urutkan langkah berikut dari pengguna menekan tombol login sampai melihat dashboard:

- (P) Browser menyimpan cookie `token`.
- (Q) Express mencocokkan password dengan `bcrypt.compare`.
- (R) React menyimpan user di AuthContext dan pindah ke `/dashboard`.
- (S) React mengirim `POST /api/auth/login`.
- (T) Express membuat JWT dan menjawab dengan `Set-Cookie`.
- (U) Express mencari user berdasarkan email.

## Soal 2: Logout setiap dimuat ulang

Pengguna mengeluh: "Setiap saya tekan F5, saya harus login lagi", padahal cookie `token` masih ada
di DevTools (tab Application). Apa yang kemungkinan kurang di frontend?

## Soal 3: Terlempar sesaat

Setelah masalah soal 2 diperbaiki, muncul masalah baru: saat halaman `/dashboard` dimuat ulang,
pengguna sempat terlempar ke `/login` lalu kembali ke dashboard (atau tetap di login). Jelaskan
penyebabnya dan perbaikannya.

## Soal 4: Pesan login

Kenapa backend sebaiknya menjawab "Email atau password salah" untuk dua keadaan berbeda (email
tidak terdaftar, dan password salah)?

## Soal 5: Gelang dan kartu member

Pada Pola B:

a. Kenapa access token dibuat pendek (misalnya 15 menit)?
b. Kenapa refresh token disimpan di cookie `httpOnly` dengan `path=/api/auth`, bukan di
   `localStorage`?
c. Apa yang terjadi pada access token saat halaman dimuat ulang, dan apa yang dilakukan aplikasi?

## Soal 6: Interceptor tanpa penjaga

```js
api.interceptors.response.use((r) => r, async (error) => {
  if (error.response?.status === 401) {
    const res = await api.post("/auth/refresh");
    accessToken = res.data.accessToken;
    return api(error.config);
  }
  return Promise.reject(error);
});
```

Server memakai rotasi refresh token. Sebutkan dua masalah yang bisa terjadi dengan kode ini.

## Soal 7: Menu admin sudah disembunyikan

"Tombol hapus film sudah tidak tampil untuk user biasa, jadi endpoint `DELETE /api/film/:id` aman."
Benar atau salah? Jelaskan, dan tulis middleware yang dibutuhkan.

## Soal 8: Isi JWT

Temanmu memasukkan `{ id, email, role, password_hash }` ke payload JWT "supaya tidak perlu query
lagi". Apa masalahnya?
