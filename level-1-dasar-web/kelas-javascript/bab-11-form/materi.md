# Bab 11. Form dengan JavaScript

> Prasyarat: [Bab 10](../bab-10-event/materi.md) dan Kelas HTML bab 12. Kode contoh di folder [`contoh/`](contoh/), file
> latihan di [`latihan/`](latihan/).

Di Kelas HTML, form dikirim ke server dan halaman berpindah. Dengan JavaScript, form bisa diperiksa dan
diproses **tanpa memuat ulang halaman**, dengan pesan error yang lebih jelas dari pesan bawaan browser.

## 11.1 Menangani `submit`

Kode: `contoh/01-submit.html` dan `contoh/01-submit.js`

```js
const form = document.querySelector("#form-pinjam");

form.addEventListener("submit", (event) => {
  event.preventDefault();                       // jangan muat ulang halaman

  const data = new FormData(form);              // ambil semua isian berdasarkan name
  const nama = data.get("nama").trim();
  const judul = data.get("judul").trim();

  document.querySelector("#hasil").textContent = `${nama} meminjam ${judul}`;
  form.reset();
});
```

### Penjelasan kode

| Kode | Arti |
|---|---|
| `form.addEventListener("submit", ...)` | Dengarkan **form**, bukan klik tombol. Event `submit` juga terjadi saat menekan Enter di dalam input. |
| `event.preventDefault()` | Batalkan perilaku bawaan (mengirim dan memuat ulang halaman) |
| `new FormData(form)` | Kumpulkan isian berdasarkan atribut `name` |
| `data.get("nama")` | Ambil satu isian, selalu string |
| `form.reset()` | Kosongkan form |
| `novalidate` di `<form>` | Matikan validasi bawaan browser, karena validasinya dikerjakan JavaScript |

### Hasilnya (dari percobaan)

Isi "Sari" dan "Sapiens", tekan Enter: muncul "Sari meminjam Sapiens", form kosong lagi, dan alamat halaman
tidak berubah.

## 11.2 Validasi dan pesan error yang aksesibel

Kode: `contoh/02-validasi.html` dan `contoh/02-validasi.js`

```js
function validasi(data) {
  const error = {};
  if (!data.email.endsWith("@students.amikom.ac.id")) {
    error.email = "Pakai email kampus (@students.amikom.ac.id).";
  }
  if (data.sandi.length < 8) {
    error.sandi = "Kata sandi minimal 8 karakter.";
  }
  return error;
}

function tampilkanError(form, error) {
  for (const nama of ["email", "sandi"]) {
    const input = form.elements[nama];
    const pesan = document.querySelector(`#${nama}-error`);
    pesan.textContent = error[nama] || "";
    input.setAttribute("aria-invalid", error[nama] ? "true" : "false");
  }
}

const form = document.querySelector("#form-daftar");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const error = validasi(data);
  tampilkanError(form, error);

  const namaError = Object.keys(error);
  if (namaError.length > 0) {
    form.elements[namaError[0]].focus();      // fokus ke isian pertama yang salah
    return;
  }
  document.querySelector("#status").textContent = "Pendaftaran berhasil.";
});
```

### Penjelasan kode

Kode dipecah menjadi tiga bagian dengan tugas berbeda (bab 5):

1. `validasi(data)`: **logika murni**. Menerima data, mengembalikan objek error. Tidak menyentuh halaman,
   jadi bisa diuji dengan Node.
2. `tampilkanError(form, error)`: hanya menampilkan.
3. Listener `submit`: menyambungkan keduanya.

| Kode | Arti |
|---|---|
| `Object.fromEntries(new FormData(form))` | Ubah isian form menjadi objek biasa `{ email: "...", sandi: "..." }` |
| `form.elements[nama]` | Ambil input berdasarkan `name` |
| `aria-invalid="true"` | Pembaca layar mengumumkan isian ini salah. CSS memakai selector atribut (Kelas CSS bab 2) untuk garis merah. |
| `aria-describedby="email-error"` | Pesan error dibacakan saat input difokus |
| `.focus()` | Pindahkan kursor ke isian pertama yang salah |

### Hasilnya (dari percobaan)

Kirim form kosong: dua pesan merah muncul, kedua input bergaris merah, dan kursor pindah ke email. Isi
email kampus yang benar dan sandi 8 karakter: pesan hilang dan muncul "Pendaftaran berhasil."

**Validasi di browser hanya untuk kenyamanan.** Server tetap wajib memeriksa ulang (Kelas Node).

## Kesalahan umum

- Mendengarkan `click` pada tombol, bukan `submit` pada form: Enter tidak tertangani.
- Lupa `preventDefault`, halaman langsung dimuat ulang dan hasil hilang.
- Input tanpa `name`, sehingga tidak ada di `FormData`.
- Pesan error hanya berupa warna merah, tanpa teks dan tanpa `aria-invalid`.
- Validasi dicampur dengan kode tampilan dalam satu fungsi panjang.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

- File `.js` tanpa pasangan `.html` dijalankan dengan Node dari folder repo, misalnya `node level-1-dasar-web/kelas-javascript/bab-11-form/latihan/01-....js`. Di bagian bawah file ada **uji otomatis**: kerjakan sampai semua baris menampilkan `LULUS`. Jangan ubah bagian uji.
- File `.html` dibuka dengan **Open with Live Server**, dan JavaScript-nya ditulis di file `.js` dengan nama yang sama.
- Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md).

Kerjakan dari pemanasan sampai Level 3. Kunci ada di [kunci.md](kunci.md): buka **setelah** mencoba sendiri.

### Pemanasan: Ketik ulang contoh

File: [`latihan/00-pemanasan.html`](latihan/00-pemanasan.html)

Buat ulang `contoh/01-submit.html` dan `.js` di `latihan/` (`00-pemanasan.html`, `00-pemanasan.js`).

**Selesai kalau:**
- [ ] Form bekerja tanpa memuat ulang halaman.

### Level 1: Validasi murni (diuji dengan Node)

File: [`latihan/01-validasi.js`](latihan/01-validasi.js)

Lengkapi `validasiPinjam(data)` untuk form peminjaman. `data` berisi `nama`, `nim`, dan `jumlah` (semua string). Kembalikan objek error, kosong `{}` kalau semua benar. Aturan: nama minimal 3 karakter setelah `trim`; NIM berformat `22.11.4567` (petunjuk: `/^\d{2}\.\d{2}\.\d{4}$/.test(nim)`); jumlah angka bulat 1 sampai 3. Pesan error bebas, yang diuji hanya **nama kuncinya**.

Jalankan: `node level-1-dasar-web/kelas-javascript/bab-11-form/latihan/01-validasi.js`

**Selesai kalau:**
- [ ] Semua baris uji menampilkan `LULUS`.

### Level 2: Form peminjaman lengkap

File: [`latihan/02-form.html`](latihan/02-form.html) dan [`latihan/02-form.js`](latihan/02-form.js)

Pakai fungsi `validasiPinjam` dari Level 1 (salin ke file `.js` ini). Tampilkan pesan error di bawah setiap isian dengan `aria-invalid` dan `aria-describedby`, fokus ke isian pertama yang salah. Kalau benar, tambahkan peminjaman ke daftar di bawah form (pola render) dan kosongkan form.

**Selesai kalau:**
- [ ] Error tampil di bawah isian yang tepat.
- [ ] Peminjaman yang benar masuk daftar.
- [ ] Bisa dipakai sepenuhnya dengan keyboard.

### Level 3: Validasi saat mengetik, tapi tidak terlalu cepat

File: [`latihan/03-langsung.html`](latihan/03-langsung.html) dan [`latihan/03-langsung.js`](latihan/03-langsung.js)

Kembangkan Level 2: pesan error untuk sebuah isian baru muncul **setelah** pengguna meninggalkan isian itu pertama kali (event `blur`), lalu setelah itu diperbarui setiap mengetik (`input`). Isian yang belum pernah disentuh tidak boleh memerah. Simpan daftar isian yang sudah disentuh dalam sebuah `Set`. Tulis di `jawaban.md` kenapa langsung memerahkan saat huruf pertama diketik itu mengganggu.

**Selesai kalau:**
- [ ] Isian yang belum disentuh tidak menampilkan error.
- [ ] Setelah blur, error mengikuti ketikan.
- [ ] Submit tetap menampilkan semua error.

## Ringkasan

- `submit` + `preventDefault` + `FormData`.
- Pisahkan validasi (logika murni) dari tampilan.
- Error: teks, `aria-invalid`, `aria-describedby`, fokus ke isian pertama yang salah.

Berikutnya: [Bab 12. JSON dan localStorage](../bab-12-json-dan-localstorage/materi.md)
